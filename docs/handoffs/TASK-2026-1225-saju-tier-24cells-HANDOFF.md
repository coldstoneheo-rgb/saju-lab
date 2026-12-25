# 인계 — TASK-2026-1225 saju-lab 24칸 + 3단 시험 (2026-12-25)

앞 창 = dc15ccf4. 결과와 수치는 같은 폴더의 `TASK-2026-1225-saju-tier-24cells-REPORT.md`.

## 다음 창의 첫 일

1. **사람 견줌 답을 받아 문을 셈한다.** 받은 답을 사람마다 `.txt`로 한 폴더에 두고 `node tools/tally.mjs human <폴더>`. 문 = 회차마다 새 글 26 / 40 이상이고 다섯 가운데 넷이 새 글을 더 고름 · 짝 36 / 40 · 두 회차 잇달아. 답이 덜 모이면 «덜 모임»이고 합격으로 세지 않는다. 중단일 01-31.
2. **운영 모델 결과를 받아 3단 문을 셈한다.** LC가 노트북에서 `run-gemini.mjs --go`를 돌린다. 받을 것 = `text/U-gemini/` · `tier3/gemini-log.json`. 그다음 `node tools/make-tier3-sheet.mjs text/U-gemini gemini` → 견줌 답 → `node tools/tally.mjs tier3 <폴더> gemini`. 26 이상 = 3단 설계를 올림 · 15 ~ 25 = 못 쟀다, 닫지 않음 · 14 이하 = 닫음. 상대 글은 Claude가 쓴 것이라 모델이 다른 글끼리의 견줌이다.
3. **조각 3은 사용자가 다시 정한다.** 그 앞 조건: 처음 보는 틀린 글 새 묶음 둘로 «낱말 검사 + 둘째 검사»를 다시 재서 둘 다 28 / 30 이상.

## 어디에 무엇이 있나

- 시험 묶음: 서버 `~/saju-trial-1225/`(LC가 노트북으로도 옮긴다). 읽는 순서 = `README.md`. 공개 레포에 올리지 않는다. 답 열쇠는 `keys/`이고 견줄 사람에게 보내지 않는다.
- 견줌지와 답 열쇠는 짝이다. `make-human.mjs` · `make-tier3-sheet.mjs`를 글이나 칸을 바꾼 뒤 다시 돌리면 자리가 달라져, 이미 보낸 장의 답을 셈할 수 없다.
- 둘째 검사의 지시문은 `work/MEANING-CHECK.md`, 재는 묶음은 `tools/make-meaning.mjs`다. 틀린 글의 지시문은 `work/WRONG-30.md`이고, 셈은 `tools/wrong-table.mjs`로 한다(짧아서만 걸린 글은 잡은 것으로 세지 않는다).
- 작업 폴더: `~/saju-lab-wt/{cell,table,docs0}`. PR이 닫힐 때까지 둔다.

## PR (모두 draft · 02-28까지 머지 0)

#152 vite 잠금 파일(밑가지 main) ← #153 조각 1 ← #155 조각 2 · #152 ← #154 조각 0과 문서.
머지할 때는 #152부터 차례로 하고, 밑가지가 닫힌 PR은 밑을 main으로 바꾼다. 머지는 곧 배포라, 배포 뒤 첫이름 길을 확인한다(설계서 §8: `/api/app/saju-pillars` 200 · `/api/app/gemini-generate` 빈 본문 400).

## 남은 줄

- 검사기의 비차단 지적(REPORT §2 «독립 검증» 줄 끝)은 표를 채우기 전에 본다. 특히 `checkReadingInput`은 `5월 20일생` · `미시생` 꼴을 놓치므로, 글쓰기 입력은 칸의 값만으로 짜고 사람의 자료를 넣지 않는다.
- 시각 미상이고 칸이 정해지지 않는 날(`readingCellSettled`가 false)은 조각 3 화면에서 시각을 묻는다.
- `ai-interpretation-guard.ts`의 `calculated pillars` → `cell`(다음 코드 조각).
- 기존 재무 가드가 같은 문장의 부정어를 면제해 «지금 매수하세요, 망설일 일이 아니니까»가 통과한다(이번 변경 전부터 있던 것).
- Claude Code로 쓴 글을 제품에 써도 되는지 약관 확인 전. 다른 회사 모델의 채점도 아직이다.
