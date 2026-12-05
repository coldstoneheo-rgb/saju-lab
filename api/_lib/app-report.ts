/**
 * In-app report intake for the baby-naming Android app (`/api/app/report`).
 *
 * Why this exists: Play's AI-Generated Content policy asks that users can report
 * offensive output "without needing to exit the app". Today the app hands the report
 * to a mail app (leaves the app). This route lets the app finish the report in-app.
 * Delivery stays off until the operator picks a sink (see `ReportSink` below).
 *
 * Data minimisation is the contract: the body may only carry a reason code, the app
 * version, an on-device result number and at most one hanja character. No free text,
 * no name, no birth date. Unknown fields are rejected, not ignored, so a future app
 * build cannot widen what is sent without this file (and the privacy policy) changing.
 *
 * Nothing is stored here. Delivery goes through a single seam, `ReportSink`, so the
 * user's pick among ⓐ mail API / ⓑ log-only / ⓒ KV store is one implementation swap.
 * Until one is chosen the default sink is `unconfiguredSink`, which makes the route
 * answer 503 — the app treats anything other than 2xx or 429 as "fall back to the mail app", so shipping
 * this route before a sink exists changes nothing for users.
 */

export const REPORT_REASONS = ["OFFENSIVE", "WRONG", "OTHER"] as const;
export type ReportReasonCode = (typeof REPORT_REASONS)[number];

export interface AppReport {
  reason: ReportReasonCode;
  appVersion: string;
  sessionId: number | null;
  char: string | null;
}

const ALLOWED_KEYS = new Set(["reason", "appVersion", "sessionId", "char"]);
/** Matches the app's `appVersionLabel`: "2.17 (28)". */
const APP_VERSION = /^\d{1,3}(\.\d{1,3}){1,2} \(\d{1,6}\)$/;
/**
 * CJK Unified Ideographs incl. Ext A and the compatibility block — one BMP code point.
 * Ext B and above (surrogate pairs) are rejected on purpose: the app's name-hanja table is BMP;
 * a report on such a character still reaches the inbox through the app's mail fallback.
 */
const HANJA = /^[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]$/u;

export type ValidateResult = { ok: true; report: AppReport } | { ok: false; field: string };

export function validateReport(body: unknown): ValidateResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, field: "body" };
  }
  const o = body as Record<string, unknown>;
  for (const key of Object.keys(o)) {
    if (!ALLOWED_KEYS.has(key)) {
      // Fixed label — do not echo caller-chosen key names back.
      return { ok: false, field: "unknown_key" };
    }
  }
  if (typeof o.reason !== "string" || !(REPORT_REASONS as readonly string[]).includes(o.reason)) {
    return { ok: false, field: "reason" };
  }
  if (typeof o.appVersion !== "string" || !APP_VERSION.test(o.appVersion)) {
    return { ok: false, field: "appVersion" };
  }
  const sessionId = o.sessionId ?? null;
  if (sessionId !== null && !(typeof sessionId === "number" && Number.isSafeInteger(sessionId) && sessionId > 0)) {
    return { ok: false, field: "sessionId" };
  }
  const char = o.char ?? null;
  if (char !== null && !(typeof char === "string" && HANJA.test(char))) {
    return { ok: false, field: "char" };
  }
  return {
    ok: true,
    report: { reason: o.reason as ReportReasonCode, appVersion: o.appVersion, sessionId: sessionId as number | null, char: char as string | null }
  };
}

/** Same subject line the app's mail path writes, so both channels sort together in the inbox. */
const REASON_LABEL: Record<ReportReasonCode, string> = {
  OFFENSIVE: "부적절하거나 불쾌한 내용",
  WRONG: "틀린 정보(한자 뜻·획수 등)",
  OTHER: "기타"
};

export function reportSubject(r: AppReport): string {
  return (
    `[첫이름 신고] ${REASON_LABEL[r.reason]}` +
    (r.sessionId !== null ? ` · 세션 ${r.sessionId}` : "") +
    (r.char !== null ? ` · 글자 ${r.char}` : "") +
    " · 앱 안"
  );
}

export function reportText(r: AppReport): string {
  return [
    `신고 사유: ${REASON_LABEL[r.reason]}`,
    ...(r.sessionId !== null ? [`세션 번호: ${r.sessionId}`] : []),
    ...(r.char !== null ? [`글자: ${r.char}`] : []),
    `앱 버전: ${r.appVersion}`,
    "경로: 앱 안 신고(서버)"
  ].join("\n");
}

/**
 * The one swap point for ⓐ / ⓑ / ⓒ. Must throw on failure so the route can answer 502 and the app falls back to mail.
 * The route gives `deliver` DELIVER_TIMEOUT_MS (6 s) and answers 502 after that; an implementation should also abort
 * its own request by then, or a late success can duplicate the app's mail fallback.
 */
export interface ReportSink {
  readonly configured: boolean;
  deliver(subject: string, text: string): Promise<void>;
}

export const unconfiguredSink: ReportSink = {
  configured: false,
  deliver(): Promise<void> {
    return Promise.reject(new Error("report sink not configured"));
  }
};
