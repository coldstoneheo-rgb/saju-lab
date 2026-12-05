# App Gateway — 모바일 클라이언트용 무비밀 경로 (`/api/app/*`)

> 대상 소비자: `baby-naming-ai` Android 앱(vc12~). 서버 대 서버 소비자는 기존
> `/api/saju-pillars`(x-api-key 게이트)를 계속 쓴다.

## 왜 생겼나

앱은 `GEMINI_API_KEY`와 `SAJU_API_KEY`를 `BuildConfig` 상수로 들고 있었다. R8은 식별자만
줄이고 **문자열 상수는 남기므로**, 배포 번들의 dex에서 `grep -a` 한 줄로 두 키가 평문으로
나왔다(baby-naming-ai `docs/SECURITY-AUDIT-vc11.md`, 2026-08-14 실측). 그중 Gemini 키는
유료 GCP 프로젝트 키라 추출자가 소유자 청구서로 호출할 수 있었다.

**앱 안에 안전하게 키를 넣는 방법은 없다.** 그래서 키를 서버로 옮긴다. 이 디렉터리의 라우트가
그 서버다.

## 설계 원칙

1. **클라이언트 비밀 0.** 프록시 인증 토큰을 번들에 넣으면 방금 없앤 키와 똑같이 추출된다.
   따라서 `/api/app/*`는 **어떤 비밀도 요구하지 않는다.**
2. **비밀이 없으니 방어는 «모양»과 «속도»로 한다.**
   - 요청을 그대로 전달하지 않고 **허용목록으로 재구성**한다(`_lib/gemini-request.ts`).
     호출자는 모델·도구·파일·스트리밍·후보 개수를 고를 수 없다.
   - IP 단위 레이트리밋(`_lib/rate-limit.ts`).
3. **금전 상한은 코드가 아니라 GCP 콘솔의 할당량 상한**이 담당한다. 이 층은 폭발 반경을
   「Google 청구서」에서 「이 Vercel 함수」로 줄이는 것이지 0으로 만들지 않는다.

## 라우트

| 경로 | 하는 일 | 인증 | 레이트리밋 |
|---|---|---|---|
| `POST /api/app/gemini-generate` | Gemini `generateContent` 게이트웨이. 모델은 서버가 고정(`GEMINI_MODEL`, 기본 `gemini-3.5-flash`). ※ prod env 값은 별도 — 10-15 관찰 `gemini-3.6-flash`(`docs/handoffs/HO-2026-1015-saju-explicit-provider-interlock-01-REPORT.md:35`), 확인 = 사용자(Vercel env). 본문에 `provider: "claude"`가 있으면 Claude 경로(아래) | 없음 | IP당 20회 / 5분 (두 경로 공유) |
| `POST /api/app/saju-pillars` | `/api/saju-pillars`와 **동일 계약**, 키 게이트만 없음 | 없음 | IP당 30회 / 5분 |
| `POST /api/app/report` | 첫이름 앱 안 신고 접수(draft · 2026-12-05). 본문 = `reason`(OFFENSIVE·WRONG·OTHER) · `appVersion` · `sessionId?` · `char?`(한자 1자)만 — 다른 키는 400. 저장 0, 전달은 `ReportSink` 한 자리(ⓐ 메일 API / ⓑ 로그 / ⓒ KV 중 사용자 선택 전엔 `unconfiguredSink` → 503 → 앱은 메일 앱으로 폴백). 200 전달 · 415 JSON 아님(브라우저 단순 요청 차단) · 502 전달 실패 · 6초 상한 · 503 미설정 또는 전체 상한 초과 | 없음 | IP당 5회 / 24시간(IPv6는 /64) + 전체 50회 / 24시간 — **인스턴스당 최선 노력 · 재활용되면 0부터, 24시간 보장 아님** |

`gemini-generate`는 성공 응답을 **그대로** 돌려준다. 이미 배포된 앱이 표준
`generateContent` 응답을 파싱하므로 여기서 모양을 바꾸면 조용한 계약 파기가 된다.
실패 시에는 상류 본문(프로젝트·할당량 정보가 실릴 수 있다)을 감추고
`{ contract, error: { code, message } }`만 돌려주며 원문은 함수 로그에만 남긴다.

## 환경 변수 (Vercel 프로젝트)

| 이름 | 필수 | 비고 |
|---|---|---|
| `GEMINI_API_KEY` | ✅ | 없으면 `/api/app/gemini-generate`가 503. **Preview·Production 양쪽에 설정해야** 프리뷰 배포로 검증할 수 있다 |
| `GEMINI_MODEL` | — | 기본 `gemini-3.5-flash`. ※ prod env 값은 별도 — 10-15 관찰 `gemini-3.6-flash`(`docs/handoffs/HO-2026-1015-saju-explicit-provider-interlock-01-REPORT.md:35`), 확인 = 사용자(Vercel env). |
| `SAJU_API_KEY` | — | 기존 `/api/saju-pillars` 게이트용. `/api/app/*`는 쓰지 않는다 |
| `ANTHROPIC_API_KEY` | Claude 경로만 | 없으면 (`CLAUDE_ROUTING_ENABLED=1`인 배포에서) `provider: "claude"` 요청만 503, Gemini 경로는 영향 없음 → **값 삭제가 킬스위치**. Preview·Production 양쪽. 전역(setx) 금지, 로컬은 `.env.local` |
| `CLAUDE_MODEL` | — | 기본 `claude-sonnet-5-5`. 평가 라운드별 교체용. ※ prod env 값은 별도 — 관찰 기록 없음, 확인 = 사용자(Vercel env). |
| `CLAUDE_ROUTING_ENABLED` | Claude 경로만 | `"1"`일 때만 Claude를 쓸 수 있는 배포다 — 옵트인 라우팅과 **명시 `provider: "claude"` 둘 다**. 그 밖이면 명시 요청은 `403 PROVIDER_NOT_ENABLED`(Claude 호출 0, Gemini 폴백 없음), 라우팅은 Gemini만. 평가·디버그는 이 값을 켠 Preview/로컬에서 |

## Claude 경로 (`provider: "claude"`, 2026-10-11 Stage 1)

설계 정본은 `docs/DESIGN-dualllm-saju-baby.md`. 요점만 적는다.
- **인터록.** 명시 `provider: "claude"`는 `CLAUDE_ROUTING_ENABLED=1`인 배포에서만 Claude로 간다. 아니면 `403 PROVIDER_NOT_ENABLED`(2026-10-15, 무인증 경로의 키 과금 차단).
- **Gemini 경로는 무변경이다.** `provider`가 없거나 `"gemini"`면 요청·응답 바이트가 이전과 같다.
  `_lib/gemini-generate.regression.test.ts`가 이를 스냅샷으로 잠근다. 그 스냅샷이 바뀌면 갱신할 대상이 아니라 회귀다.
- **응답 모양은 같다.** 성공 시 Gemini `generateContent` 모양(`candidates[0].content.parts[0].text`)으로 돌려주므로
  앱 파서는 바뀌지 않는다. 구분은 응답 헤더 `x-llm-provider: claude`와 `modelVersion`으로 한다.
- **개수 보증.** Claude 구조화 출력은 배열 길이를 강제하지 않는다. 그래서 `minItems == maxItems`인 배열은
  `item_1..N` 필수 슬롯으로 펼쳐 보내고, 응답에서 다시 배열로 접은 뒤 원 스키마로 검사한다. 어긋나면 502를 돌려주고, 앱이 1회 재시도한다.
- `temperature`는 보내지 않는다(5.5 모델은 기본값이 아니면 400). 거절·잘림·스키마 위반은 모두 502로 끝내고, 원인은 함수 로그에만 남긴다.
- **effort.** 기본 `medium`. 요청 형제 필드 `claudeEffort: "low"`로 낮출 수 있다(`provider: "claude"`일 때만 해석).
  `"medium"`보다 높은 값은 400 — 인증 없는 경로라 호출자는 비용을 낮추는 쪽으로만 움직일 수 있다. Gemini 경로에서는 무시된다.
  도입 이유: baby 평가에서 PREMIUM이 medium으로 앱 read timeout 92초를 넘은 사례(설계 §7-1 R3, 2026-10-11).
- 함수 로그에는 `claude model=… effort=… in=… out=… ms=…`만 남기고 본문은 남기지 않는다(입력에 생년월일시가 들어 있다).

## 알려진 한계 (숨기지 않는다)

- **레이트리밋은 인메모리다.** 서버리스 인스턴스마다 자기 창을 갖는다. 실효 상한은
  `limit × 동시 인스턴스 수`이고, 분산 공격에는 사실상 무력하다. 공유 저장소(KV/Redis)가
  엄밀히 낫지만 계정·의존성·장애모드를 추가하므로 v1에서는 채택하지 않았다.
- **호출자를 인증하지 않는다.** 앱임을 증명하는 층(Play Integrity)은 별건(P2)이며,
  FREE 쿼터 파밍 방어와 같은 문제이므로 함께 설계해야 중복 투자가 없다.
- **`maxDuration: 300`**(`vercel.json`). 무거운 PREMIUM 생성이 68.7초까지 측정된 적이 있어
  60초로는 부족하다. 플랜이 이 값을 허용하지 않으면 배포가 알려준다.
