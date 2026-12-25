# WORKLOG — saju-lab

> 오케스트레이터(Life Coordinator) `/project-scan`용 요약+신호 로그. 최신이 맨 위(append-only).
> 규약 전문: life-coordinator `docs/WORKLOG_PROTOCOL.md`. 상세 세션로그는 `docs/PROGRESS.md`.

---
date: 2026-12-25
project: saju-lab
agent: claude-code (Opus 5.6, LC TASK-2026-1225 «24칸 + 3단 시험까지» · 세션 dc15ccf4)
summary: 미리 쓴 AI 글의 칸 열쇠 · 검사기 · 24칸 두 판 · 사람 견줌지 · 3단 시험 도구 — draft PR 넷, 머지 0
status: on_track
progress: "사람 견줌 직전까지 (근거: #152 · #153 · #154 · #155 draft · npm run verify EXIT 0 넷 모두 · 웹 묶음 sha256이 main과 같음 · 유료 호출 0)"
changes: ["#152 vite 7.3.8(잠금 파일)", "#153 칸 열쇠 · 깃발 일곱 · 오행 동점", "#154 AI 정책 범위 · REPORT", "#155 글 표의 꼴과 검사기"]
next: "어른 다섯에게 견줌지 1회차를 보내고 답을 모아 셈하기(중단일 01-31)"
blockers: "배포 동결 02-28 · 어른 다섯과 노트북의 Gemini 열쇠는 사용자 손"
learning_need: "이어 붙인 글을 같은 정성으로 쓰면 새 글과의 차이가 줄어든다(Claude 심판 51 / 80) — 사람 눈으로도 그런지"
---
## 의미
«LLM이 미리 쓴 풀이가 지금 글보다 나은가»를 사람 눈으로 잴 준비가 끝났다. 검사기는 에둘러 한 말을 다 잡지 못해, 싣기 전에 뜻을 읽는 둘째 검사와 사람 읽기가 필요하다는 것이 드러났다. 견줌에서 이기면 3월에 120칸으로 넓히고, 지면 접는다.

---
date: 2026-11-26
project: saju-lab
agent: claude-code (Opus 5.5, LC TASK-2026-1127 · saju-lab-b6)
summary: 무료 결과 본문 끝에 같은 곳에서 만든 서비스 2개(첫이름 · 팩폭관상) 안내 1줄씩 — 프로덕션 배포
status: shipped
progress: "교차 안내 프로덕션 (근거: #149 73c2fd2 Production deployment success · HTTP 200 · 360 캡처 · npm run verify EXIT 0 api 149 · core 1074 · web 94 · CI 3/3 · critic PASS 9/10 ×2 · LC PASS)"
changes: ["73c2fd2 feat(web): 무료 결과 본문 끝(투명성 노트 다음) 교차 안내 2줄 — 첫이름 · 팩폭관상 (#149)"]
next: "첫이름 Play Console UTM cross_promo 유입 확인(1~2주 뒤) · minion 코드 고정 여부 확인"
synergy: "saju-lab → 첫이름(Play UTM으로 셈) · 팩폭관상(사이트 쪽에선 셀 수 없음) 첫 손님 넘기기"
monetization: "유료 창구가 있는 두 서비스로 보내는 첫 연결 — 첫이름 유입은 Play Console UTM 갈래에서 확인"
---
## 의미
서비스끼리 손님을 넘기는 첫 연결이 동결(12-01) 전에 프로덕션에 나갔다. 무료 결과를 끝까지 읽은 사람에게 작은 글씨로 두 줄만 보이고, 배너 · 추적 스크립트 · 처리방침 변경은 0이다. 팩폭관상은 PC에서 토스 첫 화면으로 가고 사이트 쪽에서 셀 수 없다는 한계는 REPORT에 남겼다.

---
date: 2026-11-20
project: saju-lab
agent: claude-code (Opus 5.5, LC HO-2026-1120 plain-reading · saju-lab-31)
summary: 유료 3블록에 뜻풀이를 붙여 프로덕션에 냄 — «세트» 0, «한눈에» 4문장 + 카드 2개(기운의 세기→보탬 / 큰 틀), 줄마다 결론·뜻·근거, 사실 오류 5건 고침
status: shipped
progress: "3블록 뜻풀이 프로덕션 (근거: #147 e66b052 Production deployment success · HTTP 200 · npm run verify EXIT 0 1,312 @a7ef0ea · critic 3차 PASS 9.0 · LC 재게이트 PASS)"
changes: ["e66b052 feat(paid): 3블록 뜻풀이 — 한눈에 + 카드 2개(세기→보탬 / 큰 틀), 결론·뜻·근거 (#147)"]
next: "뜻풀이 후속 PR — REPORT §4 인계 가)나)다)(격·갈래 생활 말은 원문 직접 확인한 문헌만)"
learning_need: "십신 갈래(식상·재성 등)의 생활 말 풀이를 댈 수 있는 원문 문헌 — 레포 docs에 출처 0"
monetization: "유료 3블록이 «값만 있는 화면»에서 «읽히는 화면»으로 — 결제 선(conclusion 무료 / meaning+basis 유료)을 그을 자료 구조가 섰다"
---
## 의미
사용자가 «이 세 카드만 보고는 뭘 말하는지 모르겠다»고 한 화면을, 명리를 모르는 사람이 자기 사주에 대해 읽을 수 있는 문장으로 바꿨다. 문장은 조각으로만 짜고 조각이 말하는 조건을 골든 50건 전부에서 코어 값으로 단언하게 해, critic이 잡은 사실 오류(토 일간 비겁 표 · 월간 투출) 같은 거짓 문장이 다시 들어오면 테스트가 깨진다. 이제 사용자가 실제 화면을 보고 세 카드가 적절한지 판단할 수 있다.

---
date: 2026-11-20
project: saju-lab
agent: claude-code (Opus 5.5, LC HO-2026-1120)
summary: 유료 3블록(강약 판독·용신 후보·격국)을 프로덕션 «상세» 화면·PDF 저장용 HTML에 노출(결제 게이트 전, 사용자 결정) + 테스트 보강 기록 PR
status: shipped
progress: "3블록 프로덕션 (근거: #145 e6d92a1 Production deployment success · HTTP 200 · 360px 프로덕션 캡처 3 · npm run verify EXIT 0 1,296 → 기록 브랜치 1,303)"
changes: ["e6d92a1 feat(paid): 유료 3블록 상세 화면·HTML 저장 노출 (#145)", "기록 PR: REPORT·AGENT_STATUS·WORKLOG + 테스트 보강"]
next: "3블록 뜻풀이 문안(REPORT «뜻풀이 자리» 블록당 3줄, saju-domain) — 세트가 갈릴 때 설명 우선"
monetization: "«돈을 받을 만한 내용» 첫 조각이 화면에 섰다 — 결제 게이트(F3 A안)는 뜻풀이 문안 뒤"
---
## 의미
겨울 명리 수요 전에 유료 상품의 핵심(강약·용신·격국)을 실제 화면에 올려 사용자가 바로 써 보고 고칠 수 있게 됐다. 코어에 기본 학설이 없다는 설계를 그대로 살려 세트를 나란히 보이므로, 다음 회차 문안은 «왜 갈리는지»를 설명하는 쪽에 힘을 쓰면 된다. 결제·LLM·게이트웨이는 손대지 않았다.

---
date: 2026-11-15
project: saju-lab
agent: claude-code (Opus 5.5, LC TASK-2026-1115 R3-B)
summary: 동결 전 사실표 — baby vc24(hanja-p5) 요청 4종이 게이트웨이를 변경 없이 지남(변경 필요 0) + 그 구조 계약 테스트 PR #143(#142 원문 복사는 공개 레포 노출로 닫음)
status: on_track
progress: "게이트웨이 계약 잠금 (근거: #143 cc39fff · npm run verify CI verify pass 43s @2b60544 · 로컬 api 149/149 · tsc 0 · critic PASS 9/10)"
changes: ["#143 test(api): 한자 뜻 요청 4종 게이트웨이 계약 — 구조만(문구 가림)"]
next: "11-20 배포 창에 #143 외 넣을 것 없음(기본값) — 동결 중 429(RATE_LIMITED) 관측 시 레이트 리밋 재검토"
synergy: "baby vc24는 saju-lab 배포 동결에 걸리지 않는다 — 게이트웨이 변경 0으로 baby 단독 출시 가능"
blockers: "없음"
learning_need: "공개 레포(saju-lab)에 비공개 레포(baby) 산출물을 옮기기 전에 visibility를 확인한다 — #142 7분 노출 · 기기당 하루 10회는 클라이언트에서만 강제 — 서버는 IP·인스턴스당 20회/5분 + GCP 쿼터 캡뿐"
---
## 의미
baby가 동결 기간(12-01~)에 내보낼 «정한 이름에 한자» 모드가 이 게이트웨이에 아무 변경도 요구하지 않음을 정적 대조로 확정했고, 그 요청 4종을 고정 입력으로 쓰는 계약 테스트를 넣어 동결 해제 뒤 게이트웨이 수정이 baby를 깨면 CI가 막게 했다. 남은 위험은 서버 쪽 호출 상한이 hanja 최악 호출 수(20/일)와 같은 20회/5분이라는 경계 하나 — 수치는 REPORT, 변경은 아침 손 후보.

---
date: 2026-11-10
project: saju-lab
agent: claude-code (Opus 5.5, LC TASK-2026-1110)
summary: 무료 L2 칩 #138 프로덕션 반영 + 신살 한자 서브셋·snap LF 후속 PR + F3(유료 노출) 3안 사실표
status: shipped
progress: "무료 칩 2종 프로덕션 (근거: #138 56410de Production deployment success · 360px 전/후 캡처 · #140 head efd4369 npm run verify EXIT 0 api 125 · core 1074 · web 63 = 1262)"
changes: ["56410de feat(web): 무료 화면 L2 칩 (#138)", "#140 chore(web): 신살 한자 15자 폰트 서브셋 + *.snap eol=lf"]
next: "F3 사용자 택1(A 결제 게이트 / B #paid-preview 비노출 / C 지금대로) → 유료 3블록 착수 조건"
blockers: "없음 — SAJU_API_KEY는 Production에 있음(사용자 직접 조회 11-10)"
learning_need: "인계 수치(«13자»)는 다시 센다 — 실측 15자"
---
## 의미
11-20 마지막 배포 전에 남아 있던 런타임 PR #138이 DEC-1110 B1 위임으로 프로덕션에 나갔다. 프로덕션에서 PR 캡처와 같은 칩 값이 나오는 것을 확인했다. 한자 서브셋은 기존 파일을 바이트 그대로 다시 만드는 스크립트를 갖게 되어, 앞으로 한자를 노출할 때 재료를 다시 찾을 필요가 없다. F3 사실표로 유료 3블록의 선행 결정이 사용자 1택으로 좁혀졌다.

---
date: 2026-11-09
project: saju-lab
agent: claude-code (Opus 5.5, LC TASK-2026-1109)
summary: L2 층 노출 사용자 결정(§4 6행 제안 기본값) 기록 + 무료 화면 칩 2종(강약 팩터 요약·신살 한글 이름) PR — 머지는 사용자 승인 대기
status: on_track
progress: "결정 기록 머지 · 무료 칩 PR 게이트 단계 (근거: #137 5722e03 · #138 head 3fa596b npm run verify EXIT 0 api 125 · core 1074 · web 62 = 1261, 360px 캡처 6장)"
changes: ["5722e03 docs(design): l2-include §4 층 노출 채택 기록 (#137)", "#138 feat(web): 무료 화면 L2 칩"]
next: "#138 사용자 머지 승인(= 프로덕션 배포, 11-20 전)"
blockers: "#138 머지 = 프로덕션 배포라 사용자 직접 승인 · 유료 3블록은 유료 노출 3갈래 사용자 결정 + 13단계 문안 뒤"
learning_need: "main 머지 = Vercel 자동 프로덕션 배포 — «배포 묶음 대기» 같은 상태는 GitHub Production deployments로 실측해 적는다"
---
## 의미
사용자가 정한 층 노출 범위를 설계서에 남기고, 그중 문장 없이 낼 수 있는 무료 칩 2종만 11-20 전 마지막 배포 후보로 만들었다. 진행 중 «배포 묶음 대기»가 낡은 전제였음을 확인했다(#126·#128·#130은 이미 프로덕션). 또 유료 리포트가 결제 없이 모두에게 보인다는 점을 찾아, 유료 3블록을 섣불리 넣으면 «유료만» 결정이 깨지는 길을 막았다.

---
date: 2026-11-07
project: saju-lab
agent: claude-code (Opus 5.5, LC TASK-2026-1107)
summary: 머지 위임 설정 커밋 + 9단계 I4 갭 해소(CRLF 테스트 수정·4블록 JSON 예시 기계 대조), I1~I7 완료 실측
status: on_track
progress: "9단계 I1~I7 전부 충족 (근거: npm run verify EXIT 0 api 125 · core 1074 · web 49 = 1248 @b9c0558, CI SUCCESS)"
changes: ["893de69 머지 위임 개정 (#133)", "8cbb3b3 I4 문서 대조 정규식 CRLF 허용 (#134)", "a6e6967 I4 판독 블록 4종 JSON 예시 + 대조 테스트 (#135)"]
next: "층 노출 범위 사용자 결정(l2-include-design §4 «결정» 열) → UI HO"
blockers: "층 노출 범위 = 사용자 결정 대기(UI HO 전제)"
---
## 의미
LC 발주의 «9단계 착수» 전제가 낡았음을 코드로 확인해 중복 구현을 막고, 남은 실제 갭 둘만 처리했다. Windows에서 항상 실패하던 로컬 verify가 복구되어 CI 없이도 게이트를 믿을 수 있다. 공개 API 5블록 예시가 모두 코어 응답과 기계 대조되므로 문서가 코드에서 어긋나면 테스트가 잡는다. 머지 위임이 레포 정본에 들어와 게이트 통과 PR의 사용자 왕복이 줄었다.

---
date: 2026-11-05
project: saju-lab
agent: claude-code (클라우드 세션, LC CLOUD-2026-1105-wave6 §26 — 모델 식별자는 정책상 미기재)
summary: 8a monthBranch 안 A가 #125로 이미 완료됐음을 확인(코드 0) + AGENT_STATUS head·next_actions 11-05 실측 현행화
status: on_track
progress: "상태 문서 1건 현행화, 기능 변경 0 (근거: npm run verify EXIT 0 api 125 · core 1070 · web 49 = 1244 @494f844)"
changes: ["e2c3f58 feat(saju-core): 8a StrengthFactors.monthBranch 안 A (#125) — 기존 완료 근거", "cloud/saju-8a-monthbranch [cloud] docs: AGENT_STATUS 현행화 (PR 링크는 PR 본문)"]
next: "S-YNY 일주 출처 사용자 결정((a) getLunCalInfo / (c) 보류)"
blockers: "S-YNY 2행 = 사용자 결정 + KASI 키(클라우드 접근 불가)"
---
## 의미
LC 발주 항목이 이미 머지된 작업이었음을 git으로 확인해 중복 PR을 막았다. AGENT_STATUS가 #131 머지 전 상태로 남아 있던 것을 실측으로 고쳐, 다음 `/project-scan`이 낡은 «머지 대기»를 읽지 않게 했다.

---
date: 2026-11-03
project: saju-lab
agent: claude-code (클라우드 세션, LC CLOUD-2026-1103-wave5 §22 — 모델 식별자는 정책상 미기재)
summary: #130 게이트 관찰 후속 — include-blocks I3 타임아웃 플레이크 원인 실측·수정(expect 23,676회 → 단언 1회) + 설계서 §1 yongsinCandidates 라벨 정정
status: on_track
progress: "테스트 플레이크 1건 제거·문서-코드 불일치 1건 해소 (근거: core 6병렬 경합 실패 4/12 → 0/18, npm run verify EXIT 0 api 125 · core 1070 · web 49 = 1244)"
changes: ["5a871d0 test(saju-core): include-blocks I3 위반 수집 후 단언 1회", "71e8ca4 docs(design): l2-include §1 yongsinCandidates 라벨"]
next: "층 노출 범위 사용자 결정(l2-include-design §4 «결정» 열) → UI HO"
blockers: "층 노출 범위 = 사용자 결정 대기(UI HO 전제)"
---
## 의미
게이트에서 간헐적으로 실패하던 테스트의 원인이 계산이 아니라 단언 횟수였음을 수치로 확인하고, 검사 내용은 그대로 둔 채 시간을 줄였다. 임계값을 늘리지 않아 진짜 성능 회귀가 생기면 여전히 잡힌다. 설계서 §1 표가 코드·테스트와 다시 일치한다.

---
date: 2026-11-03
project: saju-lab
agent: claude-code (클라우드 세션, LC CLOUD-2026-1103-wave4 §15 — 모델 식별자는 정책상 미기재)
summary: 9단계 include 마지막 블록 8a strengthFactors 개방(키 라우트만) + L2 블록 5종 공통 계약 테스트(설계 §1 표 1:1 키·레코드 키·응답 JSON 어휘 가드·export·문서 예 대조)
status: on_track
progress: "9단계 데이터 블록 5/5 개방(화면·유료 노출 0) (근거: npm run verify EXIT 0 api 125 · core 1070 · web 49 = 1244, RED 371d294 → GREEN 651dc59 → 문서 426eccd)"
changes: ["cloud/saju-l2-include [cloud] 9단계 strengthFactors include 개방 (PR 링크는 PR 본문)"]
next: "층 노출 범위 사용자 결정(l2-include-design §4 «결정» 열) → UI HO"
blockers: "층 노출 범위 = 사용자 결정 대기(UI HO 전제)"
---
## 의미
발주서의 블록 5종 중 4종은 #126에서 이미 열려 있었고, 남은 것은 8a 강약 팩터 하나였다. 이제 설계서 §1 표 다섯 줄이 모두 키 라우트에서 열렸고, 블록 이름·응답 키·레코드 키·금지 어휘가 설계서와 한 테스트 파일에서 대조된다. keyless 공개면은 허용 목록을 건드리지 않아 그대로 거절한다. 남은 것은 층 노출 결정 뒤 UI HO다.

---
date: 2026-11-02
project: saju-lab
agent: claude-code (Opus 5.5, 클라우드 세션, LC CLOUD-2026-1102-wave3 §12)
summary: 상태 현행화 — AGENT_STATUS(as_of·head 7a6a0bf·phase·next_actions·metrics 1231) · 설계서 I5 완료 표기 · APP_GATEWAY prod env 주석 · l2-include REPORT 0번 #128 완료 표기 (코드 0)
status: on_track
progress: "상태 파일이 main 7a6a0bf와 일치 (근거: npm test api 125 · core 1057 · web 49 EXIT 0, git diff --stat origin/main -- packages/ apps/ api/ docs/golden/ = 0, docs/handoffs/CLOUD-2026-1102-saju-status-refresh-REPORT.md)"
changes: ["cloud/saju-status-refresh [cloud] 상태 현행화 (PR 링크는 PR 본문)"]
next: "층 노출 범위 사용자 결정(l2-include-design §4 «결정» 열) → UI HO"
blockers: "층 노출 범위 = 사용자 결정 대기(UI HO 전제)"
learning_need: "AGENT_STATUS gauge(4/8) 재산정 — L2 골든 전부 confirmed 반영 여부 LC 판정"
---
## 의미
10-27~11-02 머지(#125 I5 · #126 9단계 · #128 keyless 파생)가 상태 파일·설계서에 반영되지 않아 11-02 발주서가 끝난 I5를 다시 시켰다. 이제 next_actions에는 남은 일과 사용자 확인 4건(각각 닫히는 조건 포함), 11-20 전 배포 묶음만 남았다. 다음 발주서는 낡은 항목을 되묻지 않는다.

---
date: 2026-11-02
project: saju-lab
agent: claude-code (Opus 5.5, 클라우드 세션, LC CLOUD-2026-1102-wave2 §8)
summary: keyless include 면 fail-closed — 거절 리터럴 4개를 허용 목록 + INCLUDE_BLOCKS 파생으로 교체 · 임시 블록 끝-끝 테스트 · 모델 상수 대조표
status: on_track
progress: "9단계 후속 0번 항목 닫힘 (근거: npm run verify EXIT 0 api 125 · core 1057 · web 49, docs/handoffs/CLOUD-2026-1102-saju-keyless-i5-REPORT.md)"
changes: ["cloud/saju-keyless-i5 [cloud] keyless include fail-closed (PR 링크는 PR 본문)"]
next: "Gemini 모델 정본 결정(레포 3.5 vs prod 관찰 3.6) — 사용자"
---
## 의미
다음 L2 블록을 INCLUDE_BLOCKS에 추가해도 keyless 공개면(앱 라우트·키 미설정 키 라우트)은 자동으로 거절한다. 층 노출 결정 전 «무료 공개면 불변»이 리뷰어 기억이 아니라 테스트로 고정됐다. I5 monthBranch는 #125로 이미 집행돼 별도 PR이 없다.

---
date: 2026-10-27
project: saju-lab
agent: claude-code (Opus 5.5, saju-lab 창, LC HO-2026-1026-saju-l2-include-01, 사용자 여행 중 RC 루프)
summary: 9단계 — L2 판독 블록 4개(강약·용신 후보·격국·신살)를 saju-pillars-v1 include로 개방(키 라우트만) + 선행 게이트 테스트 + 신살·격국 보강 골든 confirmed + 8a monthBranch
status: on_track
progress: "9단계 데이터 블록 개방 완료(화면·유료 노출 0) (근거: npm run verify EXIT 0 api 118 · core 1057 · web 49, #123 d8e4ef9 · #124 7617ffa · #125 e2c3f58 · #126 839c3ba)"
changes: ["#123 d8e4ef9 docs(golden): GOLDEN-SINSAL 50 + GYEOKGUK 보강 6 confirmed", "#124 7617ffa test(saju-core): 9단계 I1 선행 게이트", "#125 e2c3f58 feat(saju-core): 8a monthBranch 안 A", "#126 839c3ba feat(saju-core,api): L2 판독 블록 4개 include 개방"]
next: "층 노출 결정 뒤 UI HO(apps/web·유료 리포트 블록 사용, 13단계 문장)"
blockers: "S-YNY 2행 = 일주 외부 출처(getLunCalInfo) 사용자 결정 대기"
monetization: "유료 리포트(generatePaidReportV1)가 쓸 판독 데이터 블록이 계약으로 열림 — 층 결정만 남음"
---
## 의미
L2 판독 층이 «코드»에서 «공개 계약의 데이터 블록»으로 올라갔다. 블록마다 골든 실행 축 confirmed가 아니면 개방 테스트가 실패하는 선행 게이트가 붙어, 검증 안 된 판독이 계약으로 새는 경로가 닫혔다. keyless 앱 라우트는 층 결정 전까지 새 블록을 거절해 무료 공개면은 그대로다.

---
date: 2026-10-26
project: saju-lab
agent: claude-code (Opus 5.5, saju-lab 창, LC HO-2026-1026-saju-sinsal-01, 사용자 여행 중 RC 루프)
summary: 신살 7종(변형 13) 표·sinsalOf·골든 50×13 pending + 9단계 include 개방 설계서 + 8a 골든 50행 confirmed(LC 재계산) 위 파생 골든 3장
status: on_track
progress: "L2 판독 층 코드 완료(8a·8b-1·8b-2·격국·신살), 골든 8a·READINGS·YONGSIN·GYEOKGUK 50 confirmed · SINSAL pending (근거: npm run verify EXIT 0 ×4 core 868→1049·api115·web49 · verifier PASS ×4 · LC 게이트 · #117~#122 MERGED). 배포 0"
changes: ["#117 3360b36 feat(saju-core): 신살 S1 SINSAL.md + 상수 파서", "#118 6890af1 feat(saju-core): 신살 S2·S4·S5 sinsalOf", "#119 16302f2 test(saju-core): 신살 S3 GOLDEN-SINSAL", "#120 963b92b docs(design): 9단계 L2 include 개방 설계", "#121 a9551fd docs(golden): 8a confirmed + 파생 골든 3장", "docs/handoffs/HO-2026-1026-saju-sinsal-REPORT.md"]
next: "9단계 include 개방 착수 HO(설계서 §5 I1~I7)"
blockers: "GOLDEN-SINSAL confirmed = LC 재계산 대기(md 표 + 명식 글자만으로 닫힘)"
learning_need: "괴강 판본 서지(壬戌 포함 vs 戊戌 포함) — 레포 내 근거 0, 사용자 확인 목록"
---
## 의미
L2 판독 층(강약 사실 → 판독 → 용신 후보 → 격국 → 신살)이 코드로 모두 닫혔다. 09-24부터 걸려 있던 8a 골든 채무도 LC 독립 재계산 800셀 일치로 풀렸다. 그 위에서 파생 골든 3장이 실행 축 confirmed가 돼, 9단계 include 개방(유료 층 전제)의 «골든 선행 게이트» 재료가 신살을 빼고 준비됐다. 층 노출 범위는 설계서에 사용자 결정 표로만 올렸고, 기본 응답은 바이트 동일이라 baby 공급은 영향이 없다.

---
date: 2026-10-26
project: saju-lab
agent: claude-code (Opus 5.5, saju-lab 창, LC HO-2026-1026-saju-8b2-gyeokguk-01, 사용자 취침 중 LC 하네스)
summary: 8b-2 용신 후보(yongsinCandidatesOf) + 격국 취격(gyeokgukReadingsOf, K1~K6 중 K3 골든 표만 8a 대기) + 의존성 audit 0
status: on_track
progress: "8b-2·격국 코드 완료·골든 표 보류(8a 50/50 pending) (근거: npm run verify EXIT 0 ×4 core 774→868·api115·web49·audit 0 · verifier PASS ×3 · LC 게이트 · #112~#115 MERGED). 배포 0"
changes: ["#112 0661a83 chore(deps): npm audit fix", "#113 d32c347 feat(saju-core): 8b-2 yongsinCandidatesOf", "#114 0237f8d feat(saju-core): 격국 gyeokgukReadingsOf", "#115 1d7475f test(saju-core): 격국 K3", "docs/handoffs/HO-2026-1026-saju-8b2-REPORT.md"]
next: "LC 8a 52행 재계산 → 파생 골든 3장(READINGS·YONGSIN·GYEOKGUK, 156행) 생성 PR — 아니면 신살 S1~S6 착수 HO"
blockers: "파생 골든 3장 = LC 채무(8a 재계산) 대기"
---
## 의미
L2 8단계 안A 순서(8b → 격국 → 신살)에서 격국까지 코드가 닫혔다. 용신과 격 모두 하나로 고르지 않고 학파별 세트를 나란히 내며, 골든 50에서 격국 세트가 21행에서 갈린다는 사실과 설계서 안의 월겁/토 고지 충돌을 실측으로 드러내 사용자 확인 목록에 올렸다. CI Audit 빨강이 풀려 다음 PR부터 게이트가 다시 초록 기준이 됐고, 기본 응답은 여전히 바이트 동일이라 baby 공급은 영향이 없다.

---
date: 2026-10-25
project: saju-lab
agent: claude-code (Opus 5.5, saju-lab 창, LC HO-2026-1025-saju-8b-design-01, 사용자 외출 중 LC 하네스)
summary: 8b 착수 — 강약 판독 설계서 + 8b-1 strengthReadingsOf(세트 2 병렬·doctrine unreviewed·세트 간 일치 필드) + 격국·신살 설계서 2장, 기본 응답 바이트 고정 테스트
status: on_track
progress: "8b-1 코드 완료·골든 보류(8a 50/50 pending) (근거: npm run verify typecheck·test api115·core774·web49·build OK, Audit만 선존재 fail · verifier PASS ×3 · LC 게이트 ×3 · #108 #109 #110 MERGED). 배포 0"
changes: ["#108 a719d90 docs(design): 8b 강약 판독 설계서", "#109 9cf9be8 feat(saju-core): 8b-1 strengthReadingsOf", "#110 8fe4a04 docs(design): 격국·신살 설계서", "docs/handoffs/HO-2026-1025-saju-8b-REPORT.md"]
next: "8b-2 yongsinCandidatesOf + 격국 착수 HO(LC) — 골든은 8a 52행 재계산 뒤"
blockers: "8b-1·격국 골든 = LC 채무(8a 재계산) 대기 · CI Audit 빨강(vitest 계열 advisory 4건, 코드 무관)"
learning_need: "괴강 판본(壬戌 포함 vs 戊戌 포함) 서지 확인 — 신살 착수 전"
---
## 의미
09-24 이후 멈췄던 L2 8단계가 «실행 축» 기준으로 다시 움직였다. 강약은 학파를 단정하지 않고 세트 둘을 나란히 내며, 골든 50에서 10행이 세트끼리 갈린다는 사실과 지장간 학파만 바꿔도 1행의 판독이 뒤집힌다는 사실을 테스트로 고정했다. baby 공급 엔진의 기본 응답은 바이트 스냅샷으로 묶여, 남은 격국·신살 단계가 붙어도 작명 결과가 조용히 바뀌지 않는다.

---
date: 2026-10-16
project: saju-lab
agent: claude-code (Opus 5.5, saju-lab 창, LC HO-2026-1016-saju-claude-list-prompt-ab-01, 무인 루프)
summary: Claude 목록 전용 system 레이어(2판 지적 5유형) + 24쌍 재생성·2심판 96호출 A/B — 발음오행 오기 12→0/156, Claude 심판 15–5–4→18–2–4, Gemini 심판 7–8–9→9–6–9
status: on_track
progress: "레이어 구현·A/B 완료 (근거: npm run verify exit 0 api115·core740·web49, verifier PASS, PR #107 CI pass, 생성 24/24·심판 96/96 실패 0, Anthropic 실비 ≈$2.28/$5). 프로덕션 호출·배포 0"
changes: ["#107 feat(api): Claude 목록 system 레이어 + docs/eval/2026-10-16-claude-list-prompt-ab.md", "baby #187 fbe536c -DevalKinds"]
next: "LC·사용자 DEC — 레이어 채택 여부 + 목록 main 60s 컷(ROUTED_LIST_MAIN_TIMEOUT_MS) 동시 결정, FREE는 레이어 2판(strokeYinyang 문장) 재측정 여부"
blockers: "없음 (결정 대기만)"
---
## 의미
2판에서 지적된 Claude 목록의 정확성 결함(성씨 발음오행 오기·독음·자원오행)이 프롬프트 한 블록으로 결정적 지표상 0이 됐다. 대가는 PREMIUM 상류 p95 44.6→57.5s로, 라우팅 60s 컷과 여유 2s다. 그래서 레이어 채택은 타임아웃 값과 묶어서 정해야 한다. FREE는 두 심판 모두 설명 길이 축에서 후퇴했다. 레이어는 env `CLAUDE_LIST_LAYER=off`로 즉시 끌 수 있다.

---
date: 2026-10-15
project: saju-lab
agent: claude-code (Opus 5.5, saju-lab 창, LC HO-2026-1015 + 사용자 직접 effort TASK)
summary: 명시 provider:"claude"도 CLAUDE_ROUTING_ENABLED 인터록 뒤로(403 PROVIDER_NOT_ENABLED) + effort 정본 설정 적용
status: shipped
progress: "인터록 프로덕션 (근거: PR #104 MERGED f95cb94, verify exit 0 api111·core740·web49, verifier high PASS, 프로덕션 스모크 claude→403·기본→200)"
changes: ["f95cb94 fix(api): 명시 provider claude 인터록 (#104)", "76c2611 chore(claude): effort 정본 적용 (#103)"]
next: "baby 레포 디버그 토글·평가 하네스 문서에 «프로덕션 명시 Claude = 403, ENABLED=1 Preview/로컬에서» 1줄 갱신(baby 워커)"
---
## 의미
무인증 게이트웨이에서 body 한 줄로 Anthropic 키를 쓰던 경로가 닫혔다. 피해 상한이 크레딧이던 비용 누수가 0이 됐다. 릴리스 앱은 provider를 보내지 않으므로 사용자 동작은 그대로다. 평가는 이제 `CLAUDE_ROUTING_ENABLED=1`인 배포에서만 돈다.

---
date: 2026-10-12
project: saju-lab
agent: claude-code (Opus 5.5, saju-lab 창, 사용자 직접 지시 «#100 머지»)
summary: claudeEffort 옵트인 머지·프로덕션 반영 — PR #100 squash 16bb2ac, main 자동 배포 success
status: shipped
progress: "effort 옵트인 프로덕션 (근거: verifier PASS(npm run verify exit 0), CI verify pass, PR #100 MERGED 16bb2ac, Vercel 커밋 상태 success). 프로덕션 HTTP 스모크는 미실시 — auto-mode 분류기가 유료 호출로 차단"
changes: ["16bb2ac feat(api): Claude 경로 claudeEffort 옵트인 (#100)"]
next: "baby 러너가 프로덕션 별칭에 provider:claude + claudeEffort:low로 PREMIUM 재측정(LC → baby 워커)"
blockers: "프로덕션 스모크(high→400, low→200)는 사용자 허용 필요 · 사용자 콘솔: D3 Anthropic 월 한도 $20 · Vercel Protection Bypass 시크릿 폐기"
---
## 의미
평가 러너가 effort를 낮춰 PREMIUM 지연을 다시 잴 수 있게 됐다. 앱은 이 필드를 보내지 않으므로 사용자 트래픽 동작은 그대로다. Anthropic API가 effort "low"를 실제로 받는지는 mock 테스트로만 확인됐다 — baby 재측정이 첫 라이브 확인이 된다.

---
date: 2026-10-11
project: saju-lab
agent: claude-code (Opus 5.5, saju-lab 창, LC HO 격상 — effort 옵트인)
summary: 게이트웨이 Claude 경로에 claudeEffort "low"|"medium" 옵트인 — baby 평가 R3(PREMIUM 92s 초과) 대응, 기본 medium 불변
status: on_track
progress: "구현·검증 완료·미머지 (근거: npm run verify exit 0 api 65·core 740·web 49, P1 스냅샷 diff 0, 번들 index-CSoxBuOG.js 불변)"
changes: ["(브랜치 feat/claude-effort-optin, PR 대기)"]
next: "사용자 직접 승인 → main 머지(= 프로덕션) → baby 러너가 prod 별칭에 provider:claude + claudeEffort:low로 PREMIUM 재측정"
blockers: "머지 = 프로덕션 배포 → 사용자 직접 승인(§7-7)"
---
## 의미
인증 없는 경로라 호출자가 고를 수 있는 effort는 기본 이하(low/medium)로만 열었다. 앱은 이 필드를 보내지 않으므로 실트래픽 동작은 그대로이고, 평가 러너만 지연을 줄인 설정을 재측정할 수 있다. Preview HTTP 검증은 보호 우회 시크릿을 되살리지 않으려고 생략했다(LC 판정).

---
date: 2026-10-11
project: saju-lab
agent: claude-code (Opus 5.5, saju-lab 창, 사용자 직접 승인)
summary: 이중 LLM Stage 1 머지·프로덕션 반영 — PR #98 squash 347a465, main 자동 배포가 프로덕션 별칭에 올라감
status: shipped
progress: "Stage 1 프로덕션 (근거: PR #98 MERGED 347a465, dpl_2XcwQh3B READY·별칭 saju-lab-phi, 프로덕션 스모크 gemini 200·claude 200 x-llm-provider:claude, provider 오입력 400, 런타임 오류 1h 0건, 머지 직전 P1 스냅샷 diff 0)"
changes: ["347a465 feat(api): 이중 LLM Stage 1 (#98)"]
next: "Stage 2 baby 디버그 토글 + 평가 75회(PREMIUM p95 지연 판정) — LC가 baby 워커에 발주"
blockers: "사용자 콘솔: D3 Anthropic 월 한도 $20 · Vercel Protection Bypass for Automation 시크릿 폐기"
---
## 의미
Claude 경로가 프로덕션에서 켜졌지만, 앱은 provider 필드를 보내지 않으므로 사용자 트래픽은 그대로 Gemini로 간다. Claude를 실제로 쓰는 건 Stage 2 디버그 토글부터다. 킬스위치는 Vercel의 ANTHROPIC_API_KEY 값 삭제이고, 삭제해도 Gemini 경로는 영향이 없다.

---
date: 2026-10-11
project: saju-lab
agent: claude-code (Opus 5.5, saju-lab 창, LC HO Stage 1 구현)
summary: 이중 LLM Stage 1 — 게이트웨이 Claude 경로(provider 필드·구조화 출력·개수 펼침·Gemini 모양 역변환), Preview 스파이크 2회 PASS. 머지·프로덕션은 사용자 복귀 뒤
status: on_track
progress: "Stage 1 구현 완료·미머지 (근거: npm run verify exit 0 api 62·core 740·web 49, P1 스냅샷 diff 0, verifier PASS, Preview 7fb2be5 스파이크 PREMIUM 10/10·편지 200)"
changes: ["16b853e chore(deps): npm audit fix", "46d583b test(api): P1 회귀 잠금", "41387d9 feat(api): Claude 경로", "7fb2be5 docs(gateway)", "(브랜치 feat/dualllm-claude-gateway, PR 대기)"]
next: "사용자 복귀 → PR 머지 승인 → 프로덕션 승격 승인 → Stage 2 baby 디버그 토글(baby 워커)"
blockers: "머지·프로덕션 승격·D3 콘솔 월 한도·Protection Bypass 시크릿 폐기 = 사용자 콘솔/승인 대기"
learning_need: "vercel curl은 보호된 Preview 접근 시 확인 없이 프로젝트 우회 시크릿을 생성 → 보호 Preview 스모크 경로를 미리 정해 둘 것"
---
## 의미
Gemini 경로를 바이트 단위로 고정해 둔 채(P1 스냅샷 diff 0) Claude로 같은 작명 계약을 만족시켰다. PREMIUM 10선은 개수·키 순서·한국어를 실호출 1회에서 모두 지켰다. 남은 리스크는 지연(66.8s, 앱 타임아웃 92s)뿐이고, Stage 2 평가에서 p95로 판정한다.

---
date: 2026-10-11
project: saju-lab
agent: claude-code (Opus 5.5, saju-lab 창, LC HO 설계 단계)
summary: HO-2026-1011 이중 LLM(Gemini 유지 + Claude 추가) 설계문 v2 — docs/DESIGN-dualllm-saju-baby.md (코드 0, PR 0)
status: on_track
progress: "설계 완료조건 1–7 초안 완료, LC 판정 F1–F6 수용 (근거: 설계문 §0 체크리스트·§9 협의 이력, LC [판정] 10-11). 구현 0"
changes: ["(미커밋) docs/DESIGN-dualllm-saju-baby.md"]
next: "사용자 sign-off(D2 토글 단계화 · D3 워크스페이스 지출 한도 · D4 평가 세트 · D5 SDK 대 fetch) → §6 P1 증명 PR 먼저"
blockers: "구현은 사용자 sign-off + ANTHROPIC_API_KEY(사용자 손, Vercel env) 뒤"
synergy: "같은 펼침·역변환 규칙을 MLP 11 스키마 트랙(PLAN-2026-1011 §4-C)에 재사용 가능"
learning_need: "Claude 구조화 출력은 minItems/maxItems 미지원, Opus/Sonnet 5.5는 강제 tool_choice 400 → 스키마 패리티 설계는 모델 문서부터"
---
## 의미
Gemini 경로를 바이트 단위로 그대로 두고 Claude를 붙일 수 있는 지점이 게이트웨이 한 곳이라는 것을 확인했다. 그러면서 발주안의 두 전제(강제 tool 호출, 스키마 개수 보증)가 Claude에서 성립하지 않는다는 것을 문서 근거로 반박했고 LC가 수용했다. 이 설계로 baby 앱의 파서를 바꾸지 않고 품질 비교 평가를 시작할 수 있고, 사용자 sign-off 하나만 남았다.

---
date: 2026-09-24
project: saju-lab
agent: claude-code (Fable 5.1, saju-lab-a8, 세션 마감)
summary: 새벽 PR 4건 머지(#93 8a 검증 팩 · #94 투자권유 어휘 가드 · #95 베타 UI 정적 가드 · #96 head 갱신) · 프로덕션 = 베타 UI(번들 불변) · 마감 인계서
status: shipped
progress: "main e7df39c(+인계서 PR) · 테스트 806 · 프로덕션 saju-lab-phi 베타 UI (근거: npm run verify exit 0, 4 머지 커밋 Vercel Deployment has completed, 번들 index-CSoxBuOG.js 불변)"
changes:
  - "#93 54230cb chore(golden): 8a 검증 팩"
  - "#94 4f8c0da feat(saju-core): 한국어 투자권유 어휘 가드"
  - "#95 1731038 test(web): 베타 UI 정적 가드"
  - "#96 e7df39c docs: 새벽 루프 head 갱신"
next: "LC 8a 골든 52행 재계산 → confirmed PR(OPEN_REVIEW_ROUND 삭제). 8b는 G2-3 뒤"
blockers: "사용자 결정 4건 대기: G2-3 · PF 가드 종결(PIDS) · playwright 360px 실측 · 8b 착수 — 인계서 §2"
learning_need: "git add -A 금지(셸 부산물 파일 혼입 사례) · Bash heredoc의 이중 백슬래시 접힘 → 정규식 든 파일은 Write/Edit로"
---
## 의미
8a는 LC가 재계산할 한 파일이 main에 있고, 재무 섹션은 코드 가드가 생겼으며, 베타 UI는 대비·탭 타깃·한자 서브셋이 회귀 테스트로 잠겼다. 프로덕션은 베타 UI 그대로이고 이번 4 머지는 화면을 바꾸지 않았다. 다음 진척은 전부 사용자 결정(G2-3·playwright)과 LC 재계산에 걸려 있다.

---
date: 2026-09-24
project: saju-lab
agent: claude-code (Fable 5.1, saju-lab-a8, 새벽 루프)
summary: LC 새벽 TASK 4항 완료 — PR #93 8a 검증 팩 · #94 투자권유 어휘 가드 · #95 베타 UI 정적 가드(전부 verifier PASS·LC 게이트 PASS·머지 보류) · head 갱신
status: on_track
progress: "main d0b290a · 대기 PR 3(#93 문서+스크립트 / #94 테스트 796 / #95 테스트 798) (근거: 각 PR CI verify pass, 로컬 npm run verify exit 0, verifier PASS 3건, LC 게이트 PASS 코멘트)"
changes:
  - "#93 chore(golden): 8a 강약 팩터 검증 팩 (167a4fc)"
  - "#94 feat(saju-core): 한국어 투자권유 어휘 가드 (b8519cc→32f06b1, verifier 권고 2건 반영)"
  - "#95 test(web): 베타 UI 정적 가드 (bd9f450)"
next: "기상 후 #93·#94·#95 머지(새벽 배포 0 규칙) → LC 8a 골든 52행 재계산 → confirmed PR"
blockers: "Vercel Hobby 배포 한도 재소진(새벽 PR 푸시 4회) — 프리뷰만 영향, 프로덕션은 92cbd13 번들 그대로. 다음 main 머지 배포는 한도 해제 뒤"
learning_need: "① 새벽 배치는 PR 푸시 횟수 자체가 Vercel Hobby 한도를 먹는다 — 한 PR에 커밋을 모아 푸시. ② 어휘 가드는 «권유 형태»만 잡고 같은 문장 부정·면책은 통과시켜야 면책문을 오탐하지 않는다(문장 경계 = 구두점 + 종결어미). ③ woff2 cmap은 Node 내장 brotli로 파싱 가능 — 외부 의존성 0으로 서브셋 누락 검사 가능."
---
## 의미
8a는 LC가 재계산할 수 있는 한 파일(입력→명식→층→팩터별 유도 근거)이 생겨 confirmed 라운드가 열릴 수 있다. 재무 섹션은 회의 A1이 지적한 «코드 가드 없는 유일한 표면»에서 벗어났다(런타임 변경 없이 테스트 린트). 베타 UI는 대비·탭 타깃·한자 서브셋이 회귀 테스트로 잠겼고, 남은 것은 브라우저 기반 360px 실측(playwright = 사용자 결정)이다.

---
date: 2026-09-24
project: saju-lab
agent: claude-code (Fable 5.1, saju-lab-a8)
summary: #89 베타 UI 1차 머지 92cbd13 → 프로덕션 saju-lab-phi 반영(사용자 직접 승인, HO 격상)
status: shipped
progress: "main 92cbd13 · 테스트 788 · 프로덕션 번들 index-CSoxBuOG.js = 로컬 빌드 (근거: 병합 트리 npm run verify exit 0, Vercel Deployment has completed, curl 200)"
changes:
  - "#89 92cbd13 feat(web): 베타 UI 1차"
next: "LC 8a 골든 52행 재계산 → confirmed PR(OPEN_REVIEW_ROUND 삭제)"
learning_need: "프로덕션 배포 승인은 LC 채널 origin:user 인용이 있어도 saju-lab 창 AskUserQuestion으로 직접 확인(§7-7). main 최신 반영 확인은 merge-tree + 병합 트리 verify로 하면 head SHA·Vercel 프리뷰 소모 없이 된다."
---
## 의미
베타 UI가 프로덕션에 올라갔다 — 귀가 테스트 DoD(명식 → 4주·십신·합충·대운을 베타 디자인으로)가 실사용 URL에서 충족된다. Vercel 배포 한도는 머지 시점에 이미 풀려 있어 추가 조치가 필요 없었다. 남은 것은 8a confirmed와 G2-3 뒤 8b다.

---
date: 2026-09-23
project: saju-lab
agent: claude-code (Opus 5.5, 외출 모드 마감)
summary: #90 8a 머지 a253f08 · #89 베타 UI는 프리뷰 상태로 머지 보류 · 인계서 작성
status: on_track
progress: "main a253f08 · 테스트 788 (근거: #90 CI verify pass, verifier PASS, LC 머지 가). 프로덕션은 ad0f1f6 유지(Vercel 배포 한도)"
changes:
  - "#90 a253f08 feat(saju-core): L2 8a 강약 팩터"
next: "사용자 승인 + Vercel 한도 해제 뒤 #89 머지"
blockers: "Vercel Hobby 배포 한도 초과(24시간) — 지출 0 원칙이라 Pro 전환 없음"
---
## 의미
8a 사실 층이 main에 들어갔고 공개 계약·화면은 그대로다. 귀가 테스트는 #89 프리뷰로 한다. 프로덕션 반영은 사용자 승인과 배포 한도 해제 두 조건이 필요하다.

---
date: 2026-09-23
project: saju-lab
agent: claude-code (Opus 5.5, 외출 모드 AWAY-PLAN §2-1)
summary: 8a 강약 팩터 구현(PR #90, 골든 50행 pending) + 베타 UI 1차(PR #89, 프리뷰 URL, 머지 보류 = 사용자 승인)
status: on_track
progress: "8a 코드·골든 pending·REPORT 완료, 베타 UI 프리뷰 배포 (근거: npm run verify exit 0 — #90 788 / #89 675, verifier PASS 2건, #89 CI·Vercel pass)"
changes:
  - "#90 feat(saju-core): L2 8a 강약 팩터 (b0d806c·5d7aac4)"
  - "#89 feat(web): 베타 UI 1차 (2302b1b)"
next: "사용자 귀가: #89 프리뷰(Vercel 로그인 필요)를 보고 머지 승인 → 머지 = 프로덕션 반영. LC: 8a 골든 50행 재계산 → confirmed PR"
blockers: "#89 머지 = 프로덕션 배포라 사용자 직접 승인 필요 · 8b = G2-3"
learning_need: "main 머지 = Vercel 프로덕션 자동 배포(번들 해시로 실측). UI PR 완료 조건을 «머지»가 아니라 «프리뷰 URL»로 둬야 «프로덕션은 프리뷰까지만» 제약과 맞는다. 이 기기는 다른 세션 부하로 Chrome 확장·vite dev가 멈춤 → headless playwright + vite preview로 검증."
---
## 의미
귀가 테스트 DoD(명식 입력 → 4주·십신·합충·대운을 베타 디자인으로 보기)는 프리뷰 URL에서 충족됐고 프로덕션은 그대로다. 8a는 판결 없는 사실 층이 골든 50으로 잠겼다. LC가 재계산해 confirmed가 되면 9단계 API include와 8b(G2-3 뒤)로 이어질 수 있다.

---
date: 2026-09-23
project: saju-lab
agent: claude-code (Opus 5.5, 세션 마감)
summary: 세션 마감 — PR #83~#87 5건 착지(골든 50 confirmed·교차 구현 차분 게이트·L2 121행 confirmed·워커 settings·8단계 설계 채택), 마감 인계서 작성
status: on_track
progress: "main 6a0b1e2 · 골든 4표 전 행 confirmed · 차분 unexplained 0 · 테스트 388→675 (근거: docs/handoffs/2026-09-23-golden50-diff-stage8-design-close-handoff.md §1, 각 PR CI 초록)"
changes:
  - "#83 골든 11→50 · #84 차분 게이트 · #85 L2 confirmed · #86 워커 settings · #87 8단계 설계"
next: "새 세션: 8a 강약 팩터 구현(STRENGTH.md · strength-factors.ts · GOLDEN-STRENGTH-FACTORS 50행)"
blockers: "8b = 사용자 G2-3 결정"
learning_need: "§6-4 워커 주권 첫 적용 — LC 발주의 「코어가 강약 판정」을 회의 확정안 근거로 반박했고 LC가 4건 전부 판정 수용. 절차형 발주를 전부 수용하던 앞 세션 패턴을 끊었다."
---
## 의미
8단계 착수 조건 중 결정론 쪽(골든 ≥ 50 confirmed · 교차 구현 차분 0)이 다 채워졌다. 남은 것은 사람 결정(G2-3)뿐이고, 그와 무관한 8a는 설계가 채택돼 바로 들어갈 수 있다.

---
date: 2026-09-23
project: saju-lab
agent: claude-code (Opus 5.5, TASK L2 39행 confirmed)
summary: 골든 십신·합충·대운 39·39·43행 pending → confirmed(LC 검산 1,042셀 불일치 0) + OPEN_REVIEW_ROUND 삭제(pending 상한 전면 복귀) + 머리말 모호점 2건 정정
status: on_track
progress: "골든 4표 전 행 confirmed(명식 50 · 십신 50 · 합충 50 · 대운 59) — G1-3 충족 (근거: npm run verify exit 0, life-coordinator/docs/VERIFY-2026-0923-golden-l2-39.md)"
changes:
  - "#85 docs(golden): L2 골든 3표 39·39·43행 confirmed"
next: "LC 판정 → 머지. 8단계 HO는 사용자 G2-3 결정 뒤"
blockers: "#83·#84 브랜치·worktree 정리 = 분류기 allow 대기"
---
## 의미
골든이 50명식 전부 confirmed가 되어 8단계(강약·용신) 착수 조건 중 «골든 ≥ 50 confirmed»와 «차분 unexplained 0»이 모두 채워졌다. 남은 조건은 사용자 G2-3 결정뿐이다.

---
date: 2026-09-23
project: saju-lab
agent: claude-code (Opus 5.5, HO-2026-0923-saju-cross-impl-diff-01)
summary: 교차 구현 차분 테스트 — saju-core ↔ lunar-typescript 5,550건(골든 50 포함)+음력 1,000건, unexplained 0 CI 게이트(별도 스텝). PR 오픈, LC 판정 대기
status: on_track
progress: "unexplained 0(시드 3종) · 변이 시험(입춘 +10분)에서 unexplained 577로 게이트 실패 확인 · 코어 변경 0 (근거: npm run diff:cross-impl exit 0, npm run verify exit 0, verifier PASS, docs/CROSS-IMPL-DIFF.md)"
changes:
  - "#84 test(cross-impl): saju-core ↔ lunar-typescript 차분 게이트"
next: "LC 판정 → 머지 · #83 뒷정리(분류기 allow 뒤) · LC 검산 라운드 뒤 L2 39행 confirmed TASK"
blockers: "#83 브랜치·worktree 삭제 = auto-mode 분류기 차단, 사용자 allow 규칙 대기"
learning_need: "rebase 전 실행 수치(시드 1·42)를 REPORT에 그대로 적었다가 verifier가 잡았다 — 기준 커밋이 바뀌면 문서 수치는 전부 다시 돌린다."
---
## 의미
처음으로 **다른 원천·다른 구현**과 대량 대조가 붙었다. 명식 4주·십신·지장간·충·대운 순역·대운 간지는 불일치가 전부 원인별로 설명되고(절입 초 단위 차·23시 시간 학파·한중 음력 차), 음력 차이 66개월은 KARI로 한국 쪽이 맞음을 확인했다. 표 자체의 오류를 잡는 장치가 CI에 들어갔다.

---
date: 2026-09-23
project: saju-lab
agent: claude-code (Opus 5.5, TASK-2026-0923-golden-39)
summary: 골든 명식 11 → 50행(일진 API 34/34·윤달 KARI 4/4 교차, 코어 = 설계표 39/39) + 십신·합충·대운 골든 39행분 pending 재생성 — PR 오픈, LC 판정 대기
status: on_track
progress: "골든 50행(G1-3 범주 최소치 테스트로 고정) · 테스트 388→675 · 코어 코드 변경 0 (근거: npm run verify exit 0, verifier PASS, docs/handoffs/TASK-2026-0923-golden-39-REPORT.md)"
changes:
  - "#83 docs(golden): 골든 명식 11→50행 + L2 골든 39행분 pending"
next: "LC 판정 「머지 가」 뒤 머지 → LC 검산 라운드 뒤 L2 세 표 confirmed PR(OPEN_REVIEW_ROUND 삭제) · 병행: 교차 구현 차분 HO"
blockers: "머지 = LC 판정 대기(HANDOFF §9) · L2 39행 confirmed = LC 검산 라운드"
learning_need: "설계표의 규칙 서술 1건(B6 酉酉 자형 아님)이 규칙표와 어긋났다 — 행 값은 맞고 비고만 틀렸다. 설계표 비고도 md 규칙표 오라클로 한 번 돌리면 잡힌다."
---
## 의미
골든이 50건이 되어 1920~2100 연대·9범주(진태양시·시간미상·윤달·DST·UTC+8:30·절기경계·23시대·기본·합충)를 전부 덮는다. 일주는 전 건 외부 API 인용이라 «자기정합» 단계를 벗어났고, 8단계 HO의 G1-3 발신 조건(골든 ≥ 50)을 기계 테스트로 판정할 수 있게 됐다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, 세션 마감 2차)
summary: 세션 마감 — 하루 2차분 PR #77~#81 5건 착지(십신 confirmed·합충 v1·합충 confirmed·대운 v1·소급 보정), 골든 4표 전부 confirmed, 마감 인계서 작성
status: shipped
progress: "main 392d794 · CI 초록 · 테스트 285→388 · L2 게이지 4/8 (근거: docs/handoffs/2026-09-22-l2-stage567-close-handoff.md §1 표, origin 실측 대조)"
changes:
  - "docs(handoffs): 2026-09-22 L2 5·6·7단계 + 소급 보정 세션 마감 인계서(2차)"
next: "새 세션 첫 동작 = 인계서 §4 (pull·verify·LC 핑·골든 보강 TASK 대기)"
blockers: "골든 보강 TASK·차분 테스트 HO 발주(LC) · 만세력 교차 3건·KASI 회신(사용자) — 전부 사람/LC 손"
learning_need: "머지 게이트(LC 판정 전 머지 금지)가 #80·#81에 처음 적용됐고 판정 SLO 1시간 안에 두 번 다 회신이 왔다. 판정이 조건부일 때 조건을 같은 PR에 커밋·CI·머지까지 한 번에 끝내는 흐름이 잡혔다. 검수의 결론은 «값 결함 0, 잡아내는 장치 부족»이었고 그 장치(md 오라클·pending 상한·에러표 파서·미검증 분기 10)를 오늘 채웠다."
---
## 의미
L2 결정론 3블록(십신·합충·대운)이 전부 골든 confirmed로 고정됐고 소급 검수까지 닫혔다. 다음 세션은 코어 신설이 아니라 «골든 50건 보강 + 교차 구현 차분»으로 고정력을 먼저 올린 뒤 8단계에 들어간다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, TASK-2026-0922-retro-review-fixes)
summary: 7단계 대운 PR #80 머지(786a214) + 소급 코드 검수 보정 PR(A1~A15·B1~B4·C·D1~D5·P2, 골든 대운표 16행 confirmed) 오픈 — LC 판정 대기
status: on_track
progress: "L2 게이지 4/8(대운 머지) · main 786a214 · 테스트 358→388 · 명식·십신·합충·대운 값 변경 0 (근거: npm run verify exit 0, docs/handoffs/TASK-2026-0922-retro-review-fixes-REPORT.md 항목표)"
changes:
  - "786a214 feat(saju-core): L2 대운 v1 (#80)"
  - "fix(saju-core): 소급 검수 보정 — MISSING_BIRTH_TIME 매핑·kstDate·dayMidnight 34·본문 키 대소문자 400·골든 오라클·shared=id·에러표 파서·골든 파서 lunar/출생지/옵션·DST 결번 dst·대운 절단 클램프 (PR, 머지 대기)"
next: "LC 「머지 가」 → 보정 PR 머지 → 라이브 A1·A3·A4 curl(LC) · 09-23 골든 보강 TASK(39건)·차분 테스트 HO 대기"
learning_need: "리뷰 지적 15건 중 값 결함 0, 전부 에러 코드·메타데이터·테스트 고정력 층이었다. 골든 파서가 «같은 함수로 기대값 생성»(동어반복)이던 곳을 md 오라클로 바꾼 것이 가장 큰 고정력 개선 — 다음 단계부터 골든 파서는 처음부터 md 규칙표 오라클로 쓴다."
---
## 의미
값은 맞았고 «틀렸을 때 잡아내는 장치»가 약했다는 것이 소급 검수의 결론이었다. 이번 PR은 그 장치(에러 코드 정확성·골든 오라클·pending 상한·미검증 분기 10건)를 채운 것이라, 내일 골든 39건 보강이 들어올 때 파서(윤달·출생지·옵션)와 게이트가 준비된 상태가 된다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, HO-2026-0922-saju-L2-stage7-daeun-01)
summary: 골든 합충표 confirmed(PR #79) + L2 7단계 대운 v1(12절·정규화 KST·분 소수·순역 4조합·10주+십신·절단·current) PR 오픈 — 새 머지 게이트로 LC 판정 대기
status: on_track
progress: "L2 게이지 4/8(7단계 PR 열림, 미머지) · main 60bc06c · 테스트 325→358 (근거: npm run verify exit 0, verifier PASS, docs/handoffs/HO-2026-0922-saju-L2-stage7-daeun-01-REPORT.md)"
changes:
  - "60bc06c docs(golden): 골든 합충표 11행 confirmed 기입 + 합성 케이스 3건 (#79)"
  - "feat(saju-core): L2 대운 v1 — DAEUN.md ↔ 상수, daeunOf, include daeun + referenceDate, 골든 대운표 16행 pending, 웹 대운 행 (PR 7단계, 머지 대기)"
next: "LC 「머지 가」 회신 → #7단계 스쿼시 머지 · 병행: 소급 검수 보정 PR(A1~A15·C·P2) 별도 브랜치"
blockers: "머지 게이트(09-22 18:3x 사용자): LC 코드 검수 판정 전 머지 금지 — 7단계 PR 대기 중"
learning_need: "발주서 사실 주장(1920-01-06~02-04 역행 = null)이 실측과 달랐다(소한이 표 첫 행). 발주서의 경계 사례는 반드시 코어로 한 번 돌려 REPORT에 정정을 남긴다."
---
## 의미
대운이 «분 단위 소수 그대로»로 나와 반올림 정책을 관점층에 넘겼다 — 「대운수 N」 하나를 정답으로 못 박지 않는다는 회의 원칙이 코드에 들어간 첫 사례. 이 시점부터 머지는 LC 코드 검수 판정을 거친다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, HO-2026-0922-saju-L2-stage6-interactions-01)
summary: 골든 십신표 11건 confirmed 기입(PR #77) + L2 6단계 합충형 v1(간합·육합·삼합·방합·충·형) 결정론·API include·골든 합충표 pending·웹 칩
status: shipped
progress: "L2 게이지 3/8 · main 4000671(#77) + PR 6단계 · 테스트 285→322 (근거: npm run verify exit 0, docs/handoffs/HO-2026-0922-saju-L2-stage6-interactions-01-REPORT.md C1~C6)"
changes:
  - "4000671 docs(golden): 골든 십신표 11행 confirmed 기입 + 학파 고정 머리말 + 야자시 비고 (#77)"
  - "feat(saju-core): L2 합충형 v1 — INTERACTIONS.md 정본 ↔ interactions.data.ts, interactionsOfChart, options.include interactions, 골든 합충표 pending, 웹 칩+접힘 (PR 6단계)"
next: "골든 합충표 11건 LC 페르소나 검산 → confirmed 기입 PR · 7단계(대운) HO 대기"
learning_need: "LC 지시의 «학파 토글 15셀»은 구현 학파와 md 기록용 대안을 섞어 센 값이었고, 실측(20셀)으로 §6-3 반박 → 즉시 수용. 발주서 숫자는 코어로 한 번 돌려보고 기입한다."
---
## 의미
십신표가 confirmed로 고정돼 L2 첫 블록이 «검산 완료» 상태가 됐고, 합충이 규칙 ID 단위 데이터로 나오기 시작했다(관점층이 규칙 ID로 발화할 원천). 파·해·化·가중은 전부 범위 밖으로 못 박아 결정론 코어가 해석으로 새는 것을 막았다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, 세션 마감)
summary: 사주 회의 세션 마감 — 하루에 PR #66~#74 9건 착지(L1 로드맵 스파이크·1·2·3·4 + L2 5단계), 마감 인계서 작성
status: shipped
progress: "main ecd0bda · CI 초록 · 프로덕션 ecd0bda · 테스트 22→285 (근거: docs/handoffs/2026-09-22-l1-l2-close-handoff.md §1 표, 각 HO REPORT 5본)"
changes:
  - "docs(handoffs): 2026-09-22 L1·L2 세션 마감 인계서"
next: "새 세션 첫 동작 = 인계서 §4 (pull·verify·LC 핑·6단계 HO 대기)"
blockers: "KASI 저작권 회신(D10)·골든 십신표 검산·잔재 브랜치 삭제 허락 — 전부 사용자/LC 손"
learning_need: "하루 9 PR이 가능했던 조건은 «발주서 → 첫 회신에 §6 반박 → 수용 → 착수» 왕복이 매번 10분 안에 끝났고, 완료 조건이 전부 기계 판정(명령+숫자)이었다는 것. 반박이 없던 발주는 하나도 없었고(예시 오류·게이트 정의·경로), 그 반박이 재작업을 0으로 만들었다. 다만 컨텍스트 게이지가 창에 안 보이면 «60% 규칙»을 실측으로 지킬 수 없다 — 다음 세션은 상태줄을 켜고 시작할 것."
---
## 의미
회의가 요구한 «L1 명식 정확성»이 하루 만에 검증된 데이터(KASI 절기·tzdb·KARI 음력·data.go.kr 일진)로 닫혔고, L2가 십신에서 시작됐다. 다음 세션은 코드보다 «검산(역술가)·저작권 회신·6단계 발주»라는 사람 손의 입력을 기다리는 상태다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, HO-2026-0922-saju-L2-stage5-tengods-01)
summary: L2 첫 단계 — 지장간 표(연해자평/자평진전 두 학파, md 정본↔ts 동일성 강제) + 십신 결정론(100조합 표 테스트), API include 블록, 골든 11건 십신표(검산 대기), 웹 카드 십신 라벨·지장간 접힘
status: on_track
progress: "5단계 C1·C2·C3·C5·C6 완료, C4는 머지·배포 후 keyless 실측(근거: docs/handoffs/HO-2026-0922-saju-L2-stage5-tengods-01-REPORT.md · verify exit 0 테스트 285 · 스크린샷 2장). L2 게이지 2/8."
changes:
  - "feat(saju-core): L2 지장간 표 + 십신 결정론 + options.include 블록 + 웹 라벨 (HO-2026-0922-saju-L2-stage5-tengods-01)"
next: "골든 십신표 검산(LC 페르소나) → confirmed 기입 PR · 6단계(합충) HO 대기"
learning_need: "십신처럼 «표 함수»인 것은 검산 라운드보다 «규칙 문장을 먼저 고정»하는 게 핵심이었다 — 동음양=비견/식신/편재/편관/편인 다섯 줄이 코드·문서·골든표를 한 번에 결정했고, 100조합 표는 그 문장의 전개일 뿐이다. 반면 지장간은 표 자체가 학파로 갈리므로 «칸별 불리언»이 아니라 «이름 있는 학파»로 노출해야 관점층이 고를 수 있다."
---
## 의미
회의 A2-1·F3 «코어는 천간·순서만, 일수는 데이터, 가중 없음»이 코드가 됐고, 사용자 화면이 처음으로 명식 너머의 구조(십신)를 «계산 층 라벨»로 보여 준다 — 해석은 아직 없다(A2-6 경계). 골든 십신표 11건은 역술가 검산의 착지점이며, 이 검산이 L2의 첫 외부 검증이다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, HO-2026-0922-saju-L1-stage4-lunar-01 파트 B)
summary: 음력 입력을 saju-core로 승격 — baby의 KARI 음양력 표(1900~2050)를 TS로 이식(전수 대조 54,779일 불일치 0), calendar:"lunar"+isLeapMonth 계약, 없는 날짜는 INVALID_LUNAR_DATE, 웹 음력/윤달 입력
status: shipped
progress: "4단계 파트 B 완료(근거: docs/handoffs/HO-2026-0922-saju-L1-stage4-lunar-01-REPORT.md B1~B5 · verify exit 0 테스트 262 · 공유 골든 50건 통과 · 표 sha 두 레포 동일). L1 로드맵 스파이크·1·2·3·4 전부 착지."
changes:
  - "feat(saju-core): 음력 입력 승격 — KARI 표 TS 이식 + calendar:lunar/isLeapMonth 계약 + 웹 입력 (HO-2026-0922-saju-L1-stage4-lunar-01)"
next: "다음 HO 대기(L2). baby는 변경 요구 0(계속 로컬 변환)"
synergy: "baby-naming-ai의 Kotlin 표를 스크립트로 옮기고 같은 정의의 SHA-256(3507414e…5107)을 두 레포가 상수로 들고 있어, 어느 쪽이 표를 바꾸면 테스트가 어긋남을 잡는다. baby의 getLunCalInfo 교차 요청 6건을 이 세션이 대신 조회해 1건(2028 평5/15) 정정."
learning_need: "«이식»의 신뢰는 코드 리뷰가 아니라 원본 라이브러리와의 전수 대조(54,779일)와 지문(sha) 공유에서 온다. 표는 손으로 옮기지 않고 스크립트로 뽑았고, 골든은 baby가 만든 파일을 그대로 로드한다 — 두 레포가 같은 데이터를 다른 언어로 들고 있을 때 어긋남을 잡는 장치는 «같은 정의의 해시 상수»뿐이다."
---
## 의미
1970~80년대생이 흔히 음력으로 기억하는 생일을 사주 코어가 직접 받는다. 회의 A1-5 «baby 변환기 TS 이식»이 끝나 두 앱이 같은 음력 표를 쓰고, 윤달(2025 윤6월 같은)도 웹에서 입력할 수 있다. 라이브 검증 포인트: 2025-08-08 일주 기유·2025-07-09 기묘가 data.go.kr 일진과 일치.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, HO-2026-0922-saju-L1-stage3-01 PR 2)
summary: 웹 명식 아래 「계산 규칙」 1줄 — 표준시 이력·진태양시·일주 경계를 resolution에서 조립, 경계 명식일 때만 시·도 선택 → 로컬 재계산, 23시대 접힘 참고 명식 표 + 로컬 열람 카운터
status: shipped
progress: "3단계(PR 1·2) 완료(근거: docs/handoffs/HO-2026-0922-saju-L1-stage3-01-REPORT.md · `npm run verify` exit 0 테스트 239 · 스크린샷 4장 docs/evidence/2026-09-22-stage3-web). 회의 로드맵 스파이크·1·2·3단계 전부 착지."
changes:
  - "feat(web): 명식 아래 계산 규칙 1줄 + 경계 시 시·도 선택 + 23시대 참고 명식 (HO-2026-0922-saju-L1-stage3-01 PR 2)"
next: "다음 HO 대기(4단계 음력·L2 등). 선택: HTML 내보내기에 resolution 포함"
learning_need: "카피를 계산 결과(resolution)에서만 생성하면 «화면이 거짓말할 수 없다»는 성질이 공짜로 따라온다 — 문구 상수를 두고 조건문으로 고르는 대신 값에서 문장을 만들었더니 테스트 5건이 곧 문구 명세가 됐다. 경계 창 규칙대로면 23:30은 23:00 시지 경계 안이라 «23시대 접힘 표»와 «경계 안내»가 함께 뜬다 — 사용자에겐 두 질문이 동시에 오는 셈이라 UI 단계에서 우선순위를 정할 재료."
---
## 의미
회의 F1이 화면에서 성립한다: 사용자는 «어느 규칙으로 계산했는지»를 항상 보고, 경계 명식일 때만 출생지를 묻는다. 비경계 사용자는 아무것도 보지 않는다. 다음 단계(질문 3개·카드 UI)는 이 1줄과 접힘 표를 카드 안으로 옮기는 일이다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, HO-2026-0922-saju-L1-stage3-01 PR 1)
summary: 시주 옵션 도입 — 진태양시(경도 보정만, 균시차 미적용)·23시 정책·일주 경계 학파 옵션, 반대쪽 명식 alternates 상시 계산, 경계 명식 플래그 3종, 17 시·도 경도표
status: on_track
progress: "3단계 PR 1 완료(근거: docs/handoffs/HO-2026-0922-saju-L1-stage3-01-REPORT.md C1~C3·C6 · `npm run verify` exit 0 테스트 234 · 회의 사례 13:10 서울 未→午 고정). PR 2 웹 1줄 남음."
changes:
  - "feat(saju-core): 시주 옵션 — 진태양시(경도 보정)·23시 정책·alternates·nearBoundary (HO-2026-0922-saju-L1-stage3-01 PR 1)"
next: "PR 2 웹: resolution 기반 「계산 규칙」 1줄 + 경계일 때 시·도 선택 → 로컬 재계산 + 23시대 접힘 참고 명식 + 스크린샷 3장"
learning_need: "«기본값 ON/OFF» 논쟁은 두 명식을 항상 계산하고 반대쪽을 응답에 싣는 순간 사라진다 — 결정을 코어가 아니라 화면(경계일 때만 묻기)으로 미룰 수 있기 때문이다. 경계 창은 «보정 크기»가 아니라 «보정이 경계를 넘길 수 있는 벽시계 구간»으로 정의해야 한다(회의 표기 −32~+10은 방향이 뒤집혀 있었고 실측으로 [B−10, B+34]로 정정)."
---
## 의미
회의 F1 «어느 규칙으로 계산했는지 항상 응답»과 F2 «두 명식 상시 계산»이 API에서 성립한다. 서울 13:10 출생처럼 −32분 보정으로 시지가 바뀌는 사례(전체 출생의 약 1/4이 창 안)가 «경계 명식»으로 드러나고, 웹(PR 2)은 그때만 출생지를 묻는다. 균시차는 회의 결정으로 뺐고 문서에 명문화했다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, HO-2026-0922-saju-L1-stage12-01 PR 1)
summary: 골든 명식 표를 md 정본으로 — 11건 전부 출처(KASI 24기 표 + data.go.kr 일진) 명기, 테스트가 md를 직접 파싱, 출처 없는 fixtures.ts 폐기
status: on_track
progress: "HO stage12 PR 1·2 완료(근거: docs/handoffs/HO-2026-0922-saju-L1-stage12-01-REPORT.md · `npm run verify` exit 0 테스트 217 · 일진 API 8/8 코어 일치). 다음 = 3단계 HO."
changes:
  - "feat(golden): 골든 명식 표 정본 + md 직접 파싱 테스트, fixtures.ts 폐기 (HO-2026-0922-saju-L1-stage12-01 PR 1)"
next: "3단계 HO(분 단위 시주+진태양시·23시 두 명식·경계 플래그·UI 1줄) 수신 시 착수"
learning_need: "골든의 «출처»는 값이 어디서 왔는지가 아니라 **값을 다시 만들 수 있는 경로**여야 한다. 연·월주는 KASI 표 행, 일주는 data.go.kr 일진 URL, 시주는 결정론 규칙 — 세 기둥의 출처가 각각 다르고, 같은 API의 lunSecha/lunWolgeon은 음력 기준이라 사주 연·월주 출처로 쓰면 틀린다(LC FYI). 이 구분을 표 머리말에 박아 두지 않으면 다음 사람이 잘못 채운다."
---
## 의미
회의 A5-3 «표가 정본, 테스트가 파싱»의 첫 구현이며, 역술가·사용자가 케이스를 보태는 착지점이 생겼다. 1990-01-01 병인일 앵커가 KASI 일진과 8/8 일치한 것은 일주 계산의 첫 외부 검증이다. 다음 3단계(진태양시·23시 정책)는 이 표에 «진태양시경계»·«23시대» 행을 추가하는 것으로 검증한다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, HO-2026-0922-saju-L1-stage12-01 PR 2)
summary: 한국 시간대 이력 정규화 — 1908~1961 UTC+8:30 구간과 서머타임 12연도 출생의 시계값을 KST로 환산해 절입·일주·시주 계산, 응답에 resolution(적용 오프셋·플래그) 추가
status: on_track
progress: "PR 2 완료(근거: docs/handoffs/HO-2026-0922-saju-L1-stage12-01-REPORT.md C2~C6 · `npm run verify` exit 0, 테스트 180 · 28전이 Intl 대조 통과 · 선행 게이트 3건 값 불변). PR 1(골든 표)은 일주 출처 API 활성화 대기."
changes:
  - "feat(saju-core): 한국 시간대 이력 정규화 — UTC+8:30·서머타임 환산 + resolution 응답 (HO-2026-0922-saju-L1-stage12-01 PR 2)"
next: "PR 1 골든 표 정본화 — 파서·네거티브 테스트 먼저, data.go.kr 음양력 API 활성화 통보 뒤 출처 열 채움"
blockers: "골든 일주(日柱) 출처 — data.go.kr 음양력 API는 현재 키에 미등록(사용자 활용신청 중). KASI 24기 표 저작권 회신도 대기."
learning_need: "«시간대 = Asia/Seoul»이라는 한 단어가 1908~1988년엔 5개의 서로 다른 시계를 뜻했다. 절기표(UTC+9 고정)와 출생 기록(그날의 시계)은 같은 문자열을 써도 같은 시각이 아니다. 특히 1955~1960년 여름은 UTC+9:30이라 30분+60분이 겹치고, 서머타임 종료일 밤 11시는 두 번 있었다 — «첫 번째 채택 + 플래그»처럼 규칙을 고정하고 응답에 남겨야 나중에 실측으로 되짚을 수 있다."
---
## 의미
1954~1961년생(현재 65~72세)과 1987·88년 여름 출생의 사주가 처음으로 «그날 시계»가 아니라 «절기표의 시계»로 계산된다. 1955-02-04 22:50 같은 경계 사례는 연주·월주가 통째로 바뀐다. `resolution` 필드는 회의 F1 «어느 규칙으로 계산했는지 항상 응답»의 첫 구현이며, 3단계(진태양시·23시 정책)의 옵션도 같은 자리에 쌓인다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, HO-2026-0922-saju-L1-spike-kasi-01)
summary: 절기 소스를 KASI 24기 표(1920~2100)로 교체 — 계산 범위 2000-2028 → 1920-01-06~2100-12-07, 출처 없는 손관리 5행 폐기, 2011-11-08 입동 5시간 51분 오류 수정, 독립 천문 계산으로 3자 검증
status: on_track
progress: "HO C1~C9 전부 충족(근거: docs/handoffs/HO-2026-0922-saju-L1-spike-kasi-01-REPORT.md · `npm run verify` exit 0 · astronomia ≤2030 1,332행 100% ≤60 s · cross-check 348행 판정 완료 · 테스트 162 유니크). PR feat/l1-solar-terms-kasi-1920-2100."
changes:
  - "feat(saju-core): 절기표를 KASI 24기 입기 시각 표 1920-2100에서 생성 (HO-2026-0922-saju-L1-spike-kasi-01)"
next: "KASI 저작권 사전 협의 회신 대기(사용자 발송) → 다음 HO(시간대 이력 정규화·분 단위 시지·23시 정책)"
blockers: "KASI 24기 표는 공공누리 미표시 자료 — 저작권정책상 «사전 협의» 대상. 사용자 결정으로 출처 표시 후 머지, 문의 병행. 부정 회신 시 롤백 1명령(REPORT 참조)."
synergy: "baby-naming-ai 소비 계약(saju-pillars-v1)은 필드·산식 불변, 범위만 넓어짐. 2011-11-08 03:35~09:25 출생은 라이브 API 월주가 바뀌므로 소비 앱 캐시가 있다면 무효화 대상."
learning_need: "**같은 기관의 두 산출물도 갈린다** — data.go.kr API와 KASI 24기 표는 348행 중 20행이 달랐고 1행은 6시간 차였다. «공식 출처»라는 라벨은 검증을 대체하지 못한다. 제3의 독립 계산(천문 엔진)이 있어야 둘 중 어느 쪽이 맞는지 판정할 수 있었다. 반대로 2031년 이후는 엔진끼리도 ΔT 예측으로 갈리므로 «불일치 0»을 게이트로 걸면 미래 데이터는 영원히 통과 못 한다 — 게이트는 측정 가능한 구간에만."
---
## 의미
회의 A1-1의 «L1 명식 정확성»이 처음으로 «검증된 범위 = 쓰이는 범위»가 됐다. 1950~1999년생(현재 성인 대부분)이 그동안 400을 받던 것이 사라졌고, 2011년 11월 8일 오전 출생의 월주 오류처럼 «공식 API를 믿었기 때문에 틀린» 결과를 독립 계산으로 잡아냈다. 다음 HO(시간대 이력)는 이 표가 UTC+9 고정이라는 전제 위에서 1954~1961년·서머타임 출생을 바로잡는 단계다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, 회의 D9 1단계)
summary: package-lock.json만 갱신해 #64(08-21) 이후 처음으로 npm audit 게이트·CI verify를 초록으로 복구 — 코드·의존성 범위 변경 0
status: on_track
progress: "CI 게이트 복구 완료(근거: `npm audit fix --package-lock-only` → `npm ci` exit 0 · `npm audit --audit-level=moderate` exit 0(esbuild low 1건 잔류) · `npm run verify` exit 0 · PR chore/lockfile-audit-refresh). 회의 라운드 1·3 실측 REPORT 2건 LC 송신."
changes:
  - "chore(deps): package-lock을 npm audit fix로 갱신해 moderate 이상 취약점 0 (lockfile only)"
next: "HO-2026-0922-saju-L1-spike-kasi(KASI txt 1920-2100 적재, 2~3일) — 발주서 도착 시 착수"
blockers: "내장 절기표 ↔ KASI txt(2026-09-01 계산) 불일치 22행. 특히 2011-11-08 입동 내장 09:26 vs txt 03:35(약 6시간) — 그 구간 출생의 월주가 틀릴 수 있어 정본 판정이 스파이크에 선행해야 한다."
learning_need: "CI 빨강의 원인은 의존성 충돌이 아니라 **lockfile 정체**였다(06-27 이후 node_modules만 앞서감). 「vite 범위 충돌 대기」라는 08-23 메모는 low 1건에만 해당했고 moderate 게이트를 막던 건 lock이 고정한 옛 버전이었다. 빨간 CI를 선례 삼아 머지하기 전에 `npm audit fix --dry-run --package-lock-only` 한 번이면 알 수 있었다."
---
## 의미
게이트가 빨간 채로 3개 PR(#64·#65·#66)이 머지되면서 «verify 통과 = 완료»라는 CLAUDE.md의 완료 정의가 로컬 4종으로 축소돼 있었다. 이 PR로 정의가 원래대로 돌아오고, 다음 스파이크(절기표 1920-2100 확장)의 완료 조건을 CI 초록으로 기계 판정할 수 있게 된다. 라운드 3 검증에서 나온 22행 불일치는 스파이크 발주서의 게이트 정의를 바꾼 근거다.

---
date: 2026-09-22
project: saju-lab
agent: claude-code (Opus 5, 회의 전 세션 정비)
summary: 사주 회의(09-22) 전 세션 정비 — devlog Stop 훅 재설치, CLAUDE.md에 단일 창 지시 체계(§8) 절, AGENT_STATUS.json 신설, harness-loop-engine 스킬 복제
status: on_track
progress: "정비 5건 완료(근거: PR chore/session-harness-0922 · `npm run verify` 게이트 · settings.local.json hooks.Stop 1건 실측 · AGENT_STATUS.json json.load 통과). 제품 코드 변경 0 — 엔진은 08869ff 그대로."
changes:
  - "chore(harness): 회의 전 세션 정비 — §8 지시 체계·AGENT_STATUS·harness-loop-engine 스킬"
next: "회의 라운드 1 실측 발표(절기 범위·시간대·시주·L2 갭·테스트·유료 경계) → 라운드 4 결정에 따라 L2 결정론 갭 구현 착수"
blockers: "1989-1999 절기 4행은 여전히 fixture-limited 손관리 값(KASI API totalCount=0). 회의에서 데이터 소스 결정 필요."
learning_need: "06-20에 설치했던 devlog Stop 훅이 settings.local.json에서 사라져 있었다(gitignore 파일이라 git이 지켜주지 않음). 로컬 전용 설정은 «설치했다»가 아니라 «지금 있다»를 매 세션 실측해야 한다."
---
## 의미
회의가 «실측이 이긴다»(HANDOFF §6) 규칙으로 돌아가므로 워커 세션이 LC와 같은 규약(§8 첫 줄 형식·origin 판정·피어 메시지 ≠ 승인)을 파일로 갖고 있어야 한다. 이번 정비로 saju-lab이 baby-naming-ai·log-to-contents와 같은 관제 층(AGENT_STATUS·devlog·WORKLOG)에 올라왔고, 회의 라운드 1은 이 세션이 레포 직독으로 발표한다.

---
date: 2026-08-23
project: saju-lab
agent: claude-code (Opus 5, 절기표 확장 세션)
summary: 사주 엔진이 2024년 한 해만 계산하던 것을 KASI 공공데이터로 2000~2028년으로 넓혔다 — 소비 앱의 실사용 입력이 그동안 전부 지원 범위 밖이었다
status: on_track
progress: "**월 경계 절기표 2024 1년 → 2000-02-04 ~ 2028-12-06 (352행).** 근거: `scripts/collect_public_data_solar_terms.py --start-year 2000 --end-year 2028`로 data.go.kr KASI `get24DivisionsInfo`에서 **696건(24×29) 수집, 연도별 완전성 검사 통과**. 교차검증 3중 — ① 내장 22행(2000·2010·2015·2016·2024·2025) 전부 `match`, ② 2000-2016 구간이 2026-05-26 픽스처와 **408/408 완전 일치**, ③ 2026-05-26에 기록된 2000-02 우수 오기(`dateName=입춘`)가 상류에서 교정되어 fallback 0건. 게이트: `npm run typecheck` 0, `npm test` **255건 전부 통과**(saju-core 206 + api 17 + web 32), `npm run build` 0, `git diff --check` 0. ⚠ `npm run verify`는 `npm audit`에서 실패하나 esbuild·nanoid·postcss 개발 의존성이고 **main `9e0f476`에서 동일하게 재현** — 이 변경과 무관한 선존재 결함(의존성 0개 추가)."
changes:
  - "feat(saju-core): 월 경계 절기표를 KASI 2000-2028 수집물에서 생성"
next: "baby-naming-ai 쪽 P1 — 그라운딩 폴백이 조용한 것을 고쳐 결정론 데이터 사용 여부를 결과 메타/로그에 남긴다"
blockers: "2029년 이후는 data.go.kr가 아직 레코드를 주지 않는다(2029·2030·2035·2040·2045 전부 `totalCount=0`). 1989-1999도 여전히 0건. 둘 다 코드가 아니라 데이터 공개 대기 — 공개되면 수집기 재실행만 하면 된다."
synergy: "이 결함은 saju-lab 자체 웹에서는 거의 안 보였고 **baby-naming-ai가 소비자가 된 뒤에야 드러났다**. 소비 앱의 입력 분포(=최근 태어난 아기)가 엔진의 검증 범위(=골든 픽스처가 있는 과거 연도)와 정반대였기 때문이다. 엔진을 남에게 팔면 그 순간 «검증한 범위»가 아니라 «상대가 실제로 넣는 범위»가 품질의 기준이 된다."
learning_need: "**«검증된 범위»와 «쓰이는 범위»가 어긋나면 테스트는 전부 초록인 채로 제품만 틀린다.** saju-core 테스트는 149건이 통과하고 있었고 골든 픽스처도 맞았다. 다만 그 픽스처가 1990·2010·2015·2024년이었고, 소비자가 넣는 값은 2026년이었다. 픽스처를 늘리는 것으로는 이걸 못 잡는다 — **소비자의 입력 분포를 픽스처에 넣어야** 잡힌다. 그래서 이번에 2026-06-06(baby-naming 라이브 검증 픽스처의 실제 값)을 회귀 테스트에 박아 넣었다."
---
## 의미
지금까지 이 엔진의 «지원 범위»는 골든 픽스처를 만든 연도의 부산물이었다. 2024년 matrix를 정성껏
검증했고(Phase 4T/4U), 그 검증이 좋았기 때문에 오히려 범위가 거기서 멈춰 있어도 아무도 이상하게
느끼지 않았다. 소비자가 생기고 나서야 그 범위가 **실사용과 교집합이 0**이라는 게 드러났다.

이번 변경의 핵심은 데이터가 늘어난 것이 아니라 **표를 손이 아니라 소스에서 생성하게 만든 것**이다.
`solar-terms.ts`는 이제 로직만 갖고, 값은 KASI 픽스처에서 생성한 `solar-terms.data.ts`에 있다.
2029년 데이터가 공개되면 수집기와 생성기를 다시 돌리는 것으로 끝나고, `--check` 모드가 커밋된
표와 픽스처가 어긋난 상태를 막는다. 손으로 절입 시각을 타이핑하는 단계가 사라졌다.

런타임에 공공 API를 부르는 선택지는 의도적으로 버렸다. 계산 코어는 결정론이어야 하고 같은 입력에
같은 값을 오프라인에서도 내야 하는데, 요청 시점에 외부 API를 부르면 가용성·지연·키 관리가 계산
결과의 전제가 된다. API는 생성 시점 소스로만 쓰고 근거 픽스처를 저장소에 함께 커밋했다.

남은 정직한 한계: 상한이 2028-12-06이고 1989-1999는 여전히 빈칸이다. 둘 다 조용히 틀린 값을
주는 것이 아니라 에러로 거부하므로, 다음 사람이 이걸 «해결됨»으로 오독할 여지는 없다.

---
date: 2026-08-19
project: saju-lab
agent: claude-code (Opus 5, 앱 게이트웨이 세션)
summary: baby-naming 앱이 들고 다니던 API 키 2개를 받아오기 위해 무비밀·레이트리밋 앱 경로 2개를 열었다
status: on_track
progress: "`/api/app/gemini-generate`·`/api/app/saju-pillars` 신설(PR #64). 근거: `npx tsc -p api/tsconfig.json` 클린, `npx vitest run api` **17/17**(레이트리밋 5 + 요청 검증 12), web 테스트 32건·build 통과, `git diff --check` 클린. ⚠ `npm run verify`는 `npm audit`에서 실패하나 esbuild·nanoid·postcss 전부 vite 개발 의존성이고 이 PR은 의존성을 0개 추가했다 — 선존재 결함."
changes:
  - "#64 feat(api): 앱용 무비밀 게이트웨이 — Gemini 키를 서버로 이관"
next: "PR #64 머지 + Vercel env `GEMINI_API_KEY`(Preview+Production) 등록 → baby-naming vc12 라이브 회귀로 프리뷰 URL 실검증"
blockers: "사용자 손 1건 — Vercel env `GEMINI_API_KEY` 미등록 상태에서는 `/api/app/gemini-generate`가 503."
synergy: "**소비 방향이 뒤집혔다.** 지금까지 saju-lab은 baby-naming에 «계산»을 팔았는데, 이제 «키 보관»과 «상류 호출»까지 맡는다 — 앱 쪽 비밀 0개가 그 대가로 얻은 것이다. 이 패턴(모바일 클라이언트용 무비밀 게이트웨이)은 앞으로 다른 앱이 유료 API를 쓸 때 그대로 재사용된다."
learning_need: "**클라이언트 비밀이 없으면 방어는 «모양»과 «속도»뿐이고, 그 둘은 남용을 0으로 못 만든다.** 그래서 이 층의 목표를 «막는다»가 아니라 «폭발 반경을 유한하게»로 적었다. 레이트리밋이 인메모리라 인스턴스별이라는 것, 호출자를 인증하지 않는다는 것을 `docs/APP_GATEWAY.md`에 숨기지 않고 적은 이유도 같다 — 방어의 한계를 적어두지 않으면 다음 사람이 이걸 «해결됨»으로 읽는다."
---
## 의미
baby-naming vc11 번들에서 API 키 2개가 dex 평문으로 나왔고(08-14 감사), 그중 하나는 유료 GCP 키였다.
앱 안에 키를 안전하게 넣는 방법은 없으므로 키가 갈 곳이 필요했고, 그 자리가 여기다.

설계에서 가장 중요한 선택은 **프록시 인증 토큰을 만들지 않은 것**이다. 앱 번들에 넣은 토큰은 방금 없앤
키와 똑같이 추출되므로, 그걸 «인증»으로 계산에 넣으면 08-14에 배운 착시(보안스러운 이름의 도구를
방어로 세는 것)를 그대로 반복하게 된다. 대신 요청을 전달하지 않고 **허용목록으로 재구성**한다 —
호출자는 모델·도구·파일·후보 개수·출력 토큰 상한을 고를 수 없다. 훔쳐도 «범용 LLM 프록시»가 아니라
«상한 걸린 작명용 텍스트 엔드포인트»라서, 훔칠 가치 자체가 낮아진다.

기존 `/api/saju-pillars`의 키 게이트는 건드리지 않았다. 발행된 v1 계약이고 다른 소비자가 있으므로
앱 하나를 위해 그쪽 인증 조건을 바꾸는 것은 계약 변경이다. 공통 로직만 `_lib/`로 뽑아 두 경로가 같은
계산기를 보게 했다.

---
date: 2026-07-02
project: saju-lab
agent: claude-code (Sonnet 5)
summary: 세션 종료 — baby-naming-ai의 HO-B 완료 기록이 로컬 커밋 상태로 남아 push 대기 중
status: blocked
progress: "HO-B 완료는 saju-lab 쪽 원격에 확정됨(PR #62 머지), baby-naming-ai 쪽 동일 기록은 로컬 커밋만 존재 (근거: baby-naming-ai 커밋 `ceff283`, `git log origin/main`에 미반영 확인)"
changes: []
next: 사용자가 baby-naming-ai에서 `git push`로 `ceff283`를 origin/main에 반영해야 오케스트레이터 cross-project 스캔에 HO-B 완료가 온전히 보인다
blockers: baby-naming-ai `WORKLOG.md`의 HO-B 완료 엔트리가 원격에 없음 — 해당 레포 관례(AI Studio main 직커밋 + 사용자 수동 push)상 에이전트가 대신 push하지 않음
synergy: 사주×작명 번들 가치사슬 완료 신호가 saju-lab 쪽에서는 완결됐으나 baby-naming-ai 쪽에서 아직 원격에 반영 안 됨
---
## 의미
HO-B(baby-naming-ai 소비측 통합) 완료를 오늘 두 저장소 WORKLOG에 기록했다. saju-lab 쪽은 PR #62로
머지돼 원격에 반영됐지만, baby-naming-ai는 "AI Studio가 main에 직접 커밋 후 사용자가 수동으로 push"하는
레포 관례 때문에 해당 커밋(`ceff283`)이 아직 로컬에만 있다. 사용자가 push하기 전까지 오케스트레이터의
`/project-scan`은 baby-naming-ai 쪽 완료 신호를 읽지 못하므로, 다음 브리핑에 "push 필요" 항목으로
노출되도록 이 블로커를 명시적으로 남긴다.

---
date: 2026-07-02
project: saju-lab
agent: claude-code (Sonnet 5)
summary: HO-B(baby-naming-ai 소비측 통합) 완료 확인 — 이미 구현돼 있던 걸 라이브 교차검증으로 확정, 양쪽 저장소 WORKLOG 갱신
status: shipped
progress: "사주×작명 가치사슬 전 구간(HO-A→HO-API→deploy-fix→HO-B) 완료 (근거: baby-naming-ai 커밋 `5efea26` 이전 `5ec49a0`/`22b3585`가 이미 통합 구현, 오늘 프로덕션 API를 baby-naming-ai 로컬 `SAJU_API_KEY`로 직접 호출해 골든 케이스 재현·확인)"
changes: ["docs/PROGRESS.md HO-B를 다음후보→완료로 갱신", "baby-naming-ai ceff283 docs(worklog): record HO-B saju API integration as complete"]
next: baby-naming-ai 쪽 후속(캐싱, `GEMINI_API_KEY` 로컬 주입 후 실기기 풀플로우 검증)은 saju-lab 소관 밖 — baby-naming-ai 레포에서 진행
synergy: 사주 엔진(saju-lab)과 작명앱(baby-naming-ai)의 API 연결이 실제로 살아있음을 라이브로 재확인 — 번들 가치사슬 첫 엔드투엔드 검증
---
## 의미
saju-lab이 발행한 HO-B 핸드오프가 이미 다른 세션(AI Studio, baby-naming-ai 레포)에서 구현·머지돼 있었는데
어느 WORKLOG에도 완료로 기록되지 않아 이 문서에는 "다음 후보"로 계속 남아 있었다. 오늘 세션에서 발견하고
프로덕션 `/api/saju-pillars`를 baby-naming-ai의 실제 키로 호출해 핸드오프의 골든 교차검증 기준을 재현함으로써
"코드는 있지만 완료로 인지되지 않은" 상태를 해소했다. 오케스트레이터가 더 이상 HO-B를 열린 작업으로 오인하지 않도록
양쪽 저장소 WORKLOG를 동시에 갱신했다.

---
date: 2026-07-01
project: saju-lab
agent: claude-opus-4-8 (Claude Code · Life Coordinator 오케스트레이터)
summary: 🧪 [시범] paused 엔트리 — HO-B(작명앱↔사주 API 통합)를 열린 루프로 표식. saju-lab 실코드 변경 없음
status: paused
progress: "Phase 6(AI 해석) 진행 중 · HO-B 미착수 상태 유지 (근거: git 최신 e970cba 2026-06-30 이후 saju-lab 코드 변경 없음 — 이 엔트리는 진척 보고가 아니라 '중단 표식'이다)"
changes: []
next: HO-B 실행 — baby-naming-ai 안드로이드가 POST /api/saju-pillars 호출 → supplementPriority로 보완 한자 작명
resume: "복귀 첫 액션 = baby-naming-ai 앱의 사주 API 호출부부터 착수. 열린 것: HO-B 지시서 미발행 · SAJU_API_KEY 미주입(개방모드)이라 통합 테스트 전 키 주입 필요. 미저장 결정: 없음(코드 미변경)."
synergy: baby-naming-ai가 이 사주 엔진의 소비측 — 사주×작명 번들 가치사슬의 다음 연결
---
## 의미
Life Coordinator의 새 열린-루프 파이프(WORKLOG `status: paused` → project-scan `open_loop` → 브리핑 `🔁 열린 루프`)를 saju-lab에서 시범 검증하기 위한 엔트리다. saju-lab 코드는 건드리지 않았고, 사주×작명 가치사슬의 다음 단계 HO-B가 "아직 시작 전이지만 오케스트레이터가 다른 작업으로 이동해 열어둔" 상태임을 기계가독 신호로 남긴다. 다음 `/project-scan`이 이 엔트리를 읽어 saju-lab 상태파일에 `open_loop`를 실으면, 아침 브리핑 "열린 루프" 섹션에 HO-B 복귀 지점이 자동 노출되는지 확인하는 것이 이 시범의 목적이다.

---
date: 2026-06-30
project: saju-lab
agent: claude-opus-4-8 (Claude Code)
summary: 프로덕션 /api/saju-pillars 500 복구 — saju-pillars-v1 서버리스 함수가 프로덕션에서 로드되도록 수정
status: shipped
progress: "Phase 6(AI 해석) 진행 중 · 사주×작명 가치사슬 HO-A(오행)→HO-API(소비계약)→deploy-fix 완료, 다음 HO-B (근거: PR #60 머지 5efea26, npm run verify 통과, 라이브 프로덕션 POST→200/GET→405 확인)"
changes: ["PR #60 fix(api): make saju-pillars-v1 serverless function load in production", "2cc159f fix(api) 프로덕션 모듈로드 복구", "8e6626b chore(api) nested api/**/*.ts tsconfig 포함"]
next: HO-B 실행 — baby-naming-ai 안드로이드가 POST /api/saju-pillars 호출 → supplementPriority로 보완 한자 작명 (핸드오프 docs/handoffs/HO-2026-0620-naming-consume-01.md)
synergy: baby-naming-ai 작명앱이 이 사주 엔진의 소비측 — 사주×작명 번들의 가치사슬
monetization: saju-pillars-v1 계약 API가 다운스트림 유료 작명 번들의 기반 인프라
learning_need: SAJU_API_KEY 환경 주입 + 플랫폼 레이트리밋 운영화 (현재 키 미설정=개방 상태)
---
## 의미
라이브 프로덕션의 `/api/saju-pillars`가 모든 요청에 500을 반환하던 상태(`@vercel/node`가 `@saju-lab/saju-core` 심링크를 번들에 재생성하지 않아 bare specifier 런타임 모듈로드 실패)를 복구했다. 이로써 사주×작명 번들의 핵심 연결 고리인 소비 계약 API가 실제로 호출 가능해져, 다음 단계인 HO-B(baby-naming-ai 안드로이드 통합)가 비로소 실행 가능한 상태가 되었다. 엔진 자체(rules-only 리포트·오행 분포·보완 우선순위)는 이미 동작하므로, 남은 잠금해제는 운영화(키 주입·레이트리밋)와 소비측 통합이다.
