import type { ApiRequest, ApiResponse } from "./http.js";
import { clientIp, parseJsonBody } from "./http.js";
import type { RateLimiter } from "./rate-limit.js";
import type { ReportSink } from "./app-report.js";
import { reportSubject, reportText, validateReport } from "./app-report.js";

const CONTRACT = "app-report-v1";

/**
 * Handler body, factored out so tests can inject the limiter and the sink.
 * Status codes the app relies on: 200 delivered · 400 bad shape · 405 · 429 over the daily
 * limit (app shows «오늘은 더 보낼 수 없어요 · 메일로 보내기») · 502/503 → app falls back to mail.
 */
export async function handleReport(req: ApiRequest, res: ApiResponse, limiter: RateLimiter, sink: ReportSink): Promise<void> {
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
  const parsed = parseJsonBody(req.body);
  const checked = parsed.ok ? validateReport(parsed.value) : ({ ok: false, field: "body" } as const);
  if (!checked.ok) {
    res.status(400).json({ contract: CONTRACT, error: { code: "BAD_REQUEST", field: checked.field } });
    return;
  }
  const decision = limiter.check(clientIp(req));
  if (!decision.allowed) {
    res.setHeader("Retry-After", String(decision.retryAfterSeconds));
    res.status(429).json({ contract: CONTRACT, error: { code: "RATE_LIMITED" } });
    return;
  }
  try {
    await sink.deliver(reportSubject(checked.report), reportText(checked.report));
  } catch {
    res.status(502).json({ contract: CONTRACT, error: { code: "DELIVERY_FAILED" } });
    return;
  }
  res.status(200).json({ contract: CONTRACT, ok: true });
}
