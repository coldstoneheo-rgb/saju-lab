# saju-core Interface Spec (Draft)

## 1) 핵심 입력 모델

```ts
export type Sex = "male" | "female" | "other";

export interface BirthInput {
  birthDate: string; // YYYY-MM-DD (Gregorian)
  birthTime?: string; // HH:mm (optional)
  timezone: string; // e.g. "Asia/Seoul"
  sex: Sex;
}
```

## 2) 계산 결과 모델

```ts
export interface Pillar {
  stem: string; // 천간
  branch: string; // 지지
}

export interface PillarsResult {
  year: Pillar;
  month: Pillar; // 절기 기준
  day: Pillar;
  time?: Pillar; // birthTime 존재 시
}
```

## 3) 리포트 생성 API

```ts
export interface ReportMeta {
  version: "1.0";
  generatedAt: string; // ISO
  locale: "ko" | "en";
  timeKnown: boolean;
  confidence: "high" | "medium" | "low";
}

export interface ReportInput {
  input: BirthInput;
  pillars: PillarsResult;
}

export interface ReportV1 {
  meta: ReportMeta;
  input: BirthInput;
  pillars: PillarsResult;
  overview: {
    summary: string;
    toneGuidelines: string[];
    disclaimers: string[];
  };
  personality: {
    strengths: string[];
    blindSpots: string[];
  };
  career: {
    trends: string[];
    risks: string[];
    actions: string[];
  };
  finance: {
    trends: string[];
    risks: string[];
    actions: string[];
  };
  yearlyOutlook: {
    year: number;
    highlights: string[];
    cautions: string[];
  };
  monthly: {
    goodMonths: string[];
    cautionMonths: string[];
  };
  actionSuggestions: {
    habits: string[];
    planning: string[];
    riskManagement: string[];
  };
  transparency: {
    certain: string[];
    inferred: string[];
    missingDataNotes: string[];
  };
}
```

## 4) 함수 인터페이스

```ts
export function calculatePillars(input: BirthInput): PillarsResult;

export function generateReportV1(input: ReportInput): ReportV1;
```

### 읽기 칸 (TASK-2026-1225 조각 1 · 어떤 응답도 아직 부르지 않음)

- `readingCellOf(pillars)` → `"gyeong-mi"` 같은 칸 열쇠. 일간 10 × 월지 12 = 120칸(`READING_CELLS`). 시주를 읽지 않아, 같은 연 · 월 · 일주면 시각을 몰라도 같은 칸이다.
- `readingCellSettled(input)` → 시각을 모를 때 칸이 정해졌는가. 일주 자체가 시각에 달린 날(서머타임 · UTC+8:30 시기의 자정 앞뒤, 조자시 · 진태양시 옵션)은 `false`다. 그날은 칸 글 대신 지금 글을 쓰거나 시각을 묻는다.
- `readingFlagsOf(input)` → 깃발 일곱. `true` · `false`는 정해진 답, `null`은 시각을 몰라 정하지 못한 답이다(그날의 시각을 삼십 분마다, 그리고 연 · 월 · 일주가 바뀌는 순간의 앞뒤를 엔진에 넣어 보고 갈리면 `null`. 한 번에 0.2초쯤 걸린다). 기둥이 다 정해진 명식은 `readingFlagsOfChart(pillars, birthKst)`.

| 깃발 | 서는 조건 |
| --- | --- |
| `dayStemCombined` | 일간이 다른 천간과 간합 |
| `monthBranchFrame` | 월지가 든 삼합 · 방합 세 글자가 다 모임(반합 제외) |
| `rootless` | 어느 지장간에도 일간과 같은 오행이 없음 |
| `climateEased` | 겨울에 화가 둘 이상 또는 여름에 수가 둘 이상(천간 + 지지 정기) |
| `nearTermStart` | 그 달의 절에서 4,320분(사흘)이 지나지 않음 |
| `monthBranchClashed` | 월지가 다른 지지와 충 |
| `monthHiddenExposed` | 월지 지장간이 연 · 월 · 시 천간에 드러남(일간 제외) |

- `fiveElementTiesOf(distribution)` → 오행 동점. `supplementPriority`는 동점을 목화토금수 차례로 가르므로, 첫째가 동점이면 `tiedForFirst`가 참이다. 기존 `fiveElements` 응답 필드는 바꾸지 않는다.

## 5) 규칙 기반 모드

- AI 없이 동작하는 `rules-only` 모드를 기본 제공
- 규칙 테이블과 설명 텍스트는 분리하여 유지
