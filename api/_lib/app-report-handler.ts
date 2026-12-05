import type { ApiRequest, ApiResponse } from "./http.js";
import { clientIp, header, parseJsonBody } from "./http.js";
import type { RateLimiter } from "./rate-limit.js";
import type { ReportSink } from "./app-report.js";
import { reportSubject, reportText, validateReport } from "./app-report.js";

const CONTRACT = "app-report-v1";

/** Sink must settle well inside the app's 10 s call timeout, or the app falls back to mail while the sink still delivers (double report). */
export const DELIVER_TIMEOUT_MS = 6000;

/**
 * Rate-limit key. IPv6 callers can rotate addresses inside their /64 at will, so v6 keys collapse
 * to the /64 prefix; v4 keys stay the full address.
 */
export function reportRateKey(ip: string): string {
  if (!ip.includes(":")) {
    return ip;
  }
  const mapped = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/i.exec(ip);
  if (mapped?.[1]) {
    // IPv4-mapped IPv6 is one v4 caller, not a shared /64 of zeros.
    return mapped[1];
  }
  const [head = "", tail = ""] = ip.split("::");
  const headParts = head ? head.split(":") : [];
  const tailParts = tail ? tail.split(":") : [];
  const fill = ip.includes("::") ? Array(Math.max(0, 8 - headParts.length - tailParts.length)).fill("0") : [];
  const full = [...headParts, ...fill, ...tailParts];
  return `${full.slice(0, 4).map((p) => p.toLowerCase().replace(/^0+(?=.)/, "")).join(":")}::/64`;
}

function withTimeout(p: Promise<void>, ms: number): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("deliver timeout")), ms);
  });
  return Promise.race([p, timeout]).finally(() => clearTimeout(timer));
}

/**
 * Handler body, factored out so tests can inject the limiters and the sink.
 * Status codes the app relies on: 200 delivered · 400 bad shape · 405 · 415 not JSON · 429 over the
 * per-caller limit (app shows its «지금은 앱에서 보낼 수 없어요 · 메일로 보내기») · 502/503 → app falls back to mail.
 *
 * `global` is a per-instance ceiling across all callers: the per-caller limiter is in-memory and
 * per-instance (best effort, resets on recycle), so this is what bounds the mail vendor quota.
 * Over it the route answers 503 and the app uses the mail app.
 */
export async function handleReport(
  req: ApiRequest,
  res: ApiResponse,
  limiter: RateLimiter,
  sink: ReportSink,
  global: RateLimiter,
  deliverTimeoutMs: number = DELIVER_TIMEOUT_MS
): Promise<void> {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "POST") {
    res.status(405).json({ contract: CONTRACT, error: { code: "METHOD_NOT_ALLOWED" } });
    return;
  }
  if (!sink.configured) {
    // Checked before the limiter so an unconfigured deploy never burns a user's daily quota.
    res.status(503).json({ contract: CONTRACT, error: { code: "NOT_CONFIGURED" } });
    return;
  }
  // JSON only. A text/plain POST is a CORS "simple request" (no preflight), so accepting it would
  // let any web page fire reports from its visitors' browsers. The app always sends application/json.
  const contentType = header(req, "content-type")?.toLowerCase() ?? "";
  if (!contentType.startsWith("application/json")) {
    res.status(415).json({ contract: CONTRACT, error: { code: "UNSUPPORTED_MEDIA_TYPE" } });
    return;
  }
  const parsed = parseJsonBody(req.body);
  const checked = parsed.ok ? validateReport(parsed.value) : ({ ok: false, field: "body" } as const);
  if (!checked.ok) {
    res.status(400).json({ contract: CONTRACT, error: { code: "BAD_REQUEST", field: checked.field } });
    return;
  }
  const decision = limiter.check(reportRateKey(clientIp(req)));
  if (!decision.allowed) {
    res.setHeader("Retry-After", String(decision.retryAfterSeconds));
    res.status(429).json({ contract: CONTRACT, error: { code: "RATE_LIMITED" } });
    return;
  }
  if (!global.check("all").allowed) {
    res.status(503).json({ contract: CONTRACT, error: { code: "BUSY" } });
    return;
  }
  try {
    await withTimeout(sink.deliver(reportSubject(checked.report), reportText(checked.report)), deliverTimeoutMs);
  } catch (err) {
    // No IP, no body — only that delivery failed, so a dead sink is visible in the function log.
    console.error("app-report delivery failed", err instanceof Error ? err.message : "unknown");
    res.status(502).json({ contract: CONTRACT, error: { code: "DELIVERY_FAILED" } });
    return;
  }
  res.status(200).json({ contract: CONTRACT, ok: true });
}
