import type { ApiRequest, ApiResponse } from "../_lib/http.js";
import { createRateLimiter } from "../_lib/rate-limit.js";
import { unconfiguredSink } from "../_lib/app-report.js";
import { handleReport } from "../_lib/app-report-handler.js";

/**
 * App-facing report intake (`/api/app/report`). Contract and rationale: `../_lib/app-report.ts`.
 *
 * Up to 5 reports per caller per 24 h, best effort: the same in-memory limiter as the other app
 * routes, so it is per instance and resets when an instance is recycled — not a guarantee.
 * Keyed by client IP (IPv6 by /64) — no new device identifier is introduced. On top of that a
 * per-instance ceiling of 50 reports per 24 h across all callers bounds the mail vendor quota;
 * over it the route answers 503 and the app uses the mail app. A durable counter (KV) belongs
 * with the sink decision if a real 24 h guarantee is needed.
 *
 * Sink: `unconfiguredSink` until the user picks ⓐ/ⓑ/ⓒ — the route then answers 503 and the
 * app keeps using the mail app. Wiring a sink is a separate, user-approved change.
 */
const DAY_MS = 24 * 60 * 60 * 1000;
const limiter = createRateLimiter(5, DAY_MS);
const global = createRateLimiter(50, DAY_MS);

export default function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  return handleReport(req, res, limiter, unconfiguredSink, global);
}
