import type { ApiRequest, ApiResponse } from "../_lib/http.js";
import { createRateLimiter } from "../_lib/rate-limit.js";
import { unconfiguredSink } from "../_lib/app-report.js";
import { handleReport } from "../_lib/app-report-handler.js";

/**
 * App-facing report intake (`/api/app/report`). Contract and rationale: `../_lib/app-report.ts`.
 *
 * 5 reports per caller per day. Same in-memory limiter as the other app routes (per-instance,
 * keyed by client IP — no new device identifier is introduced). A human reports a handful of
 * results at most; the cap only stops a script from flooding the inbox.
 *
 * Sink: `unconfiguredSink` until the user picks ⓐ/ⓑ/ⓒ — the route then answers 503 and the
 * app keeps using the mail app. Wiring a sink is a separate, user-approved change.
 */
const limiter = createRateLimiter(5, 24 * 60 * 60 * 1000);

export default function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  return handleReport(req, res, limiter, unconfiguredSink);
}
