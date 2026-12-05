import { describe, expect, it } from "vitest";
import type { ApiRequest, ApiResponse } from "./http.js";
import { createRateLimiter } from "./rate-limit.js";
import type { ReportSink } from "./app-report.js";
import { reportSubject, unconfiguredSink, validateReport } from "./app-report.js";
import { handleReport, reportRateKey } from "./app-report-handler.js";

interface Captured {
  status: number;
  headers: Record<string, string>;
  body: unknown;
}

function makeRes(): { res: ApiResponse; captured: Captured } {
  const captured: Captured = { status: 0, headers: {}, body: undefined };
  const res: ApiResponse = {
    status(code) {
      captured.status = code;
      return res;
    },
    json(payload) {
      captured.body = payload;
    },
    setHeader(name, value) {
      captured.headers[name] = value;
    }
  };
  return { res, captured };
}

function post(body: unknown, ip = "1.2.3.4"): ApiRequest {
  return { method: "POST", headers: { "x-forwarded-for": ip, "content-type": "application/json" }, body };
}

function recordingSink(fail = false): ReportSink & { sent: { subject: string; text: string }[] } {
  const sent: { subject: string; text: string }[] = [];
  return {
    configured: true,
    sent,
    deliver(subject, text) {
      if (fail) return Promise.reject(new Error("down"));
      sent.push({ subject, text });
      return Promise.resolve();
    }
  };
}

/** A global ceiling that never binds, for tests about other behaviour. */
const wide = () => createRateLimiter(1000, 1000);

const good = { reason: "WRONG", appVersion: "2.18 (29)", sessionId: null, char: "承" };

describe("validateReport — only the four minimal fields", () => {
  it("accepts the app's shapes", () => {
    expect(validateReport(good).ok).toBe(true);
    expect(validateReport({ reason: "OFFENSIVE", appVersion: "2.17 (28)", sessionId: 42 }).ok).toBe(true);
    expect(validateReport({ reason: "OTHER", appVersion: "2.17.1 (28)" }).ok).toBe(true);
  });

  it.each([
    [{ ...good, reason: "SPAM" }, "reason"],
    [{ ...good, appVersion: "latest" }, "appVersion"],
    [{ ...good, sessionId: -1 }, "sessionId"],
    [{ ...good, sessionId: 1.5 }, "sessionId"],
    [{ ...good, sessionId: "7" }, "sessionId"],
    [{ ...good, char: "承賢" }, "char"],
    [{ ...good, char: "a" }, "char"],
    [{ ...good, name: "김하윤" }, "unknown_key"],
    [{ ...good, note: "free text" }, "unknown_key"],
    [{ ...good, char: "\u{20000}" }, "char"],
    [{}, "reason"],
    [[good], "body"],
    [null, "body"]
  ])("rejects %j at %s", (body, field) => {
    expect(validateReport(body)).toEqual({ ok: false, field });
  });

  it("writes the same subject prefix as the mail path", () => {
    const r = validateReport({ ...good, sessionId: 3 });
    if (!r.ok) throw new Error("expected ok");
    expect(reportSubject(r.report)).toBe("[첫이름 신고] 틀린 정보(한자 뜻·획수 등) · 세션 3 · 글자 承 · 앱 안");
  });
});

describe("handleReport", () => {
  it("success: delivers once and answers 200", async () => {
    const sink = recordingSink();
    const { res, captured } = makeRes();
    await handleReport(post(good), res, createRateLimiter(5, 1000), sink, wide());
    expect(captured.status).toBe(200);
    expect(sink.sent).toHaveLength(1);
    expect(sink.sent[0]?.text).toContain("글자: 承");
  });

  it("failure: sink error → 502 (app falls back to mail) · unconfigured → 503 without spending quota", async () => {
    const limiter = createRateLimiter(1, 1000);
    const a = makeRes();
    await handleReport(post(good), a.res, limiter, unconfiguredSink, wide());
    expect(a.captured.status).toBe(503);
    const b = makeRes();
    await handleReport(post(good), b.res, limiter, recordingSink(true), wide());
    expect(b.captured.status).toBe(502);
  });

  it("limit: the 6th report from one caller in a day is 429 with Retry-After", async () => {
    const sink = recordingSink();
    const limiter = createRateLimiter(5, 24 * 60 * 60 * 1000);
    for (let i = 0; i < 5; i += 1) {
      const { res, captured } = makeRes();
      await handleReport(post(good), res, limiter, sink, wide());
      expect(captured.status).toBe(200);
    }
    const { res, captured } = makeRes();
    await handleReport(post(good), res, limiter, sink, wide());
    expect(captured.status).toBe(429);
    expect(Number(captured.headers["Retry-After"])).toBeGreaterThan(0);
    expect(sink.sent).toHaveLength(5);
  });

  it("shape: bad body → 400 with a fixed label, nothing delivered · GET → 405 · string JSON body with JSON content type accepted", async () => {
    const sink = recordingSink();
    const bad = makeRes();
    await handleReport(post({ ...good, name: "x" }), bad.res, createRateLimiter(5, 1000), sink, wide());
    expect(bad.captured.status).toBe(400);
    expect(bad.captured.body).toMatchObject({ error: { field: "unknown_key" } });
    const get = makeRes();
    await handleReport({ method: "GET", headers: {} }, get.res, createRateLimiter(5, 1000), sink, wide());
    expect(get.captured.status).toBe(405);
    const str = makeRes();
    await handleReport(post(JSON.stringify(good)), str.res, createRateLimiter(5, 1000), sink, wide());
    expect(str.captured.status).toBe(200);
    expect(sink.sent).toHaveLength(1);
  });

  it("csrf: text/plain or missing content type → 415, nothing delivered (no CORS-simple path)", async () => {
    const sink = recordingSink();
    for (const ct of ["text/plain", undefined, "application/x-www-form-urlencoded"]) {
      const { res, captured } = makeRes();
      const headers: Record<string, string> = { "x-forwarded-for": "9.9.9.9" };
      if (ct) headers["content-type"] = ct;
      await handleReport({ method: "POST", headers, body: JSON.stringify(good) }, res, createRateLimiter(5, 1000), sink, wide());
      expect(captured.status).toBe(415);
    }
    expect(sink.sent).toHaveLength(0);
  });

  it("broken JSON string → 400 body · unconfigured sink answers 503 before looking at a bad body", async () => {
    const sink = recordingSink();
    const broken = makeRes();
    await handleReport(post("{not json"), broken.res, createRateLimiter(5, 1000), sink, wide());
    expect(broken.captured.status).toBe(400);
    expect(broken.captured.body).toMatchObject({ error: { field: "body" } });
    const off = makeRes();
    await handleReport(post({ junk: 1 }), off.res, createRateLimiter(5, 1000), unconfiguredSink, wide());
    expect(off.captured.status).toBe(503);
  });

  it("global ceiling: over it → 503 (app falls back to mail) even from fresh callers", async () => {
    const sink = recordingSink();
    const global = createRateLimiter(2, 24 * 60 * 60 * 1000);
    const codes: number[] = [];
    for (let i = 0; i < 3; i += 1) {
      const { res, captured } = makeRes();
      await handleReport(post(good, `10.0.0.${i}`), res, createRateLimiter(5, 1000), sink, global);
      codes.push(captured.status);
    }
    expect(codes).toEqual([200, 200, 503]);
    expect(sink.sent).toHaveLength(2);
  });

  it("timeout: a sink that hangs → 502 after the deliver timeout", async () => {
    const hang: ReportSink = { configured: true, deliver: () => new Promise<void>(() => {}) };
    const { res, captured } = makeRes();
    await handleReport(post(good), res, createRateLimiter(5, 1000), hang, wide(), 20);
    expect(captured.status).toBe(502);
  });
});

describe("reportRateKey", () => {
  it("keeps IPv4 whole and collapses IPv6 to its /64", () => {
    expect(reportRateKey("1.2.3.4")).toBe("1.2.3.4");
    expect(reportRateKey("2001:db8:1:2:aaaa:bbbb:cccc:dddd")).toBe("2001:db8:1:2::/64");
    expect(reportRateKey("2001:db8:1:2::9")).toBe("2001:db8:1:2::/64");
    expect(reportRateKey("2001:DB8:0001:0002::1")).toBe("2001:db8:1:2::/64");
    expect(reportRateKey("2001:db8::1")).toBe("2001:db8:0:0::/64");
    expect(reportRateKey("::ffff:1.2.3.4")).toBe("1.2.3.4");
  });

  it("rotating addresses inside one /64 share one bucket", async () => {
    const sink = recordingSink();
    const limiter = createRateLimiter(5, 24 * 60 * 60 * 1000);
    const codes: number[] = [];
    for (let i = 1; i <= 6; i += 1) {
      const { res, captured } = makeRes();
      await handleReport(post(good, `2001:db8:1:2::${i}`), res, limiter, sink, wide());
      codes.push(captured.status);
    }
    expect(codes).toEqual([200, 200, 200, 200, 200, 429]);
  });
});
