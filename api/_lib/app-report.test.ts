import { describe, expect, it } from "vitest";
import type { ApiRequest, ApiResponse } from "./http.js";
import { createRateLimiter } from "./rate-limit.js";
import type { ReportSink } from "./app-report.js";
import { reportSubject, unconfiguredSink, validateReport } from "./app-report.js";
import { handleReport } from "./app-report-handler.js";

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
  return { method: "POST", headers: { "x-forwarded-for": ip }, body };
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
    [{ ...good, name: "김하윤" }, "name"],
    [{ ...good, note: "free text" }, "note"],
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
    await handleReport(post(good), res, createRateLimiter(5, 1000), sink);
    expect(captured.status).toBe(200);
    expect(sink.sent).toHaveLength(1);
    expect(sink.sent[0]?.text).toContain("글자: 承");
  });

  it("failure: sink error → 502 (app falls back to mail) · unconfigured → 503 without spending quota", async () => {
    const limiter = createRateLimiter(1, 1000);
    const a = makeRes();
    await handleReport(post(good), a.res, limiter, unconfiguredSink);
    expect(a.captured.status).toBe(503);
    const b = makeRes();
    await handleReport(post(good), b.res, limiter, recordingSink(true));
    expect(b.captured.status).toBe(502);
  });

  it("limit: the 6th report from one caller in a day is 429 with Retry-After", async () => {
    const sink = recordingSink();
    const limiter = createRateLimiter(5, 24 * 60 * 60 * 1000);
    for (let i = 0; i < 5; i += 1) {
      const { res, captured } = makeRes();
      await handleReport(post(good), res, limiter, sink);
      expect(captured.status).toBe(200);
    }
    const { res, captured } = makeRes();
    await handleReport(post(good), res, limiter, sink);
    expect(captured.status).toBe(429);
    expect(Number(captured.headers["Retry-After"])).toBeGreaterThan(0);
    expect(sink.sent).toHaveLength(5);
  });

  it("shape: bad body → 400 naming the field, nothing delivered · GET → 405 · string JSON body accepted", async () => {
    const sink = recordingSink();
    const bad = makeRes();
    await handleReport(post({ ...good, name: "x" }), bad.res, createRateLimiter(5, 1000), sink);
    expect(bad.captured.status).toBe(400);
    expect(bad.captured.body).toMatchObject({ error: { field: "name" } });
    const get = makeRes();
    await handleReport({ method: "GET", headers: {} }, get.res, createRateLimiter(5, 1000), sink);
    expect(get.captured.status).toBe(405);
    const str = makeRes();
    await handleReport(post(JSON.stringify(good)), str.res, createRateLimiter(5, 1000), sink);
    expect(str.captured.status).toBe(200);
    expect(sink.sent).toHaveLength(1);
  });
});
