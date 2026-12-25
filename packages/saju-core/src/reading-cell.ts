import { BRANCHES, STEMS, type Branch, type Stem } from "./cycle.js";
import type { ParsedBirthDateTime } from "./datetime.js";
import { FIVE_ELEMENTS } from "./five-elements.js";
import { interactionsOfChart } from "./l2/interactions.js";
import { strengthFactorsOf } from "./l2/strength-factors.js";
import { calculatePillars, resolveBirthKst } from "./pillars.js";
import type { BirthInput, FiveElement, FiveElementDistribution, PillarsResult } from "./types.js";

/**
 * 읽기 칸(TASK-2026-1225 조각 1) — 미리 쓴 글을 찾는 열쇠와, 그 칸이 담지 못하는 사정의 깃발.
 * 순수 함수만 둔다. 어떤 응답이나 리포트도 이 파일을 부르지 않는다(기본 응답 불변).
 */

export type ReadingCell = `${Stem}-${Branch}`;

/** 일간 10 × 월지 12 = 120, 일간 차례 → 월지 차례. */
// PURE 표시 = 아무도 부르지 않는 동안 웹 묶음에서 빠지게(화면 묶음 불변).
export const READING_CELLS: readonly ReadingCell[] = /* @__PURE__ */ STEMS.flatMap((stem) => BRANCHES.map((branch): ReadingCell => `${stem}-${branch}`));

/**
 * 칸 열쇠 = 일간 × 월지. 시주를 읽지 않으므로 같은 연 · 월 · 일주면 시각을 몰라도 같은 칸이다.
 * 다만 일주 자체가 시각에 달린 날(서머타임 · UTC+8:30 시기의 자정 앞뒤, 조자시 · 진태양시 옵션)이 있다 → `readingCellSettled`.
 */
export function readingCellOf(pillars: PillarsResult): ReadingCell {
  const cell = `${pillars.day.stem}-${pillars.month.branch}`;
  if (!(READING_CELLS as readonly string[]).includes(cell)) throw new Error(`Unknown reading cell: ${cell}`);
  return cell as ReadingCell;
}

export const READING_FLAG_IDS = [
  /** 일간합 — 일간이 다른 천간과 간합. */
  "dayStemCombined",
  /** 월지가 낀 국 — 월지가 든 삼합 · 방합 세 글자가 다 모임(반합은 세지 않음). */
  "monthBranchFrame",
  /** 뿌리 없음 — 어느 지장간에도 일간과 같은 오행이 없음. */
  "rootless",
  /** 조후 이미 풀림 — 겨울에 화가 둘 이상, 또는 여름에 수가 둘 이상(천간 + 지지 정기). */
  "climateEased",
  /** 절입 사흘 안 — 그 달의 절에서 사흘(4,320분)이 지나지 않음. */
  "nearTermStart",
  /** 월지 충. */
  "monthBranchClashed",
  /** 투출 — 월지 지장간이 연 · 월 · 시 천간에 드러남(일간 자신은 세지 않음). */
  "monthHiddenExposed"
] as const;
export type ReadingFlagId = (typeof READING_FLAG_IDS)[number];

/** true · false = 정해짐, null = 시각을 몰라(또는 절기 표 밖이라) 정하지 못함. */
export type ReadingFlags = Record<ReadingFlagId, boolean | null>;

export const NEAR_TERM_START_MINUTES = 3 * 1440;
const CLIMATE_EASED_MIN = 2;

/** 기둥이 다 정해진 명식의 깃발. 시각을 모르는 사람에게는 `readingFlagsOf`를 쓴다. `birthKst`는 resolveBirthKst(input). */
export function readingFlagsOfChart(pillars: PillarsResult, birthKst: ParsedBirthDateTime): ReadingFlags {
  const factors = strengthFactorsOf(pillars, birthKst);
  const { season, fire, water } = factors.climate;
  return {
    dayStemCombined: factors.dayStemCombined.value,
    monthBranchFrame: interactionsOfChart(pillars).branches.some(
      (entry) => (entry.kind === "samhap" || entry.kind === "banghap") && entry.branches.length === 3 && entry.pillars.includes("month")
    ),
    rootless: factors.roots.length === 0,
    climateEased: (season === "winter" && fire >= CLIMATE_EASED_MIN) || (season === "summer" && water >= CLIMATE_EASED_MIN),
    nearTermStart: factors.saryeong ? factors.saryeong.elapsedMinutes < NEAR_TERM_START_MINUTES : null,
    monthBranchClashed: factors.monthBranchClashed.value,
    monthHiddenExposed: factors.exposed.some((entry) => entry.pillar === "month" && entry.in.some((pillar) => pillar !== "day"))
  };
}

interface PossibleChart {
  minute: number;
  pillars: PillarsResult;
  birthKst: ParsedBirthDateTime;
}

/**
 * 시각을 모르는 입력이 그날 가질 수 있는 명식들 — 삼십 분마다와 하루의 끝, 그리고 연 · 월 · 일주가 바뀌는 순간의 앞뒤 1분.
 * 엔진이 받지 않는 시각(서머타임으로 건너뛴 시각 등)은 빼고, 하나도 없으면(잘못된 입력) 엔진의 오류를 그대로 던진다.
 */
function possibleCharts(input: BirthInput): PossibleChart[] {
  const chartAt = (minute: number): PossibleChart => {
    const timed = { ...input, birthTime: `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}` };
    return { minute, pillars: calculatePillars(timed), birthKst: resolveBirthKst(timed) };
  };
  const tryAt = (minute: number): PossibleChart[] => {
    try {
      return [chartAt(minute)];
    } catch {
      return [];
    }
  };
  const datePart = ({ pillars }: PossibleChart): string => JSON.stringify([pillars.year, pillars.month, pillars.day]);
  const samples = [...Array.from({ length: 48 }, (_, slot) => slot * 30), 1439].flatMap(tryAt);
  if (samples.length === 0) return [chartAt(720)];
  const edges = samples.slice(1).flatMap((after, index) => {
    let low = samples[index] as PossibleChart;
    let high = after;
    if (datePart(low) === datePart(high)) return [];
    while (high.minute - low.minute > 1) {
      const middle = tryAt((low.minute + high.minute) >> 1)[0];
      if (!middle) break;
      if (datePart(middle) === datePart(low)) low = middle;
      else high = middle;
    }
    return [low, high];
  });
  return [...samples, ...edges];
}

/** 이 입력의 칸이 정해졌는가. 시각을 알면 언제나 참, 모르면 그날 어느 시각이어도 같은 칸일 때만 참. */
export function readingCellSettled(input: BirthInput): boolean {
  if (input.birthTime !== undefined) return true;
  return new Set(possibleCharts(input).map((chart) => readingCellOf(chart.pillars))).size === 1;
}

/**
 * 깃발 일곱. 시각을 모르면 그날의 시각을 다 대어 보고 모두 같은 답일 때만 그 답을 준다
 * (이미 선 깃발은 서고, 시각에 달린 깃발은 null). 일주가 갈리는 날도 엔진을 그대로 돌려 함께 본다.
 */
export function readingFlagsOf(input: BirthInput): ReadingFlags {
  if (input.birthTime !== undefined) return readingFlagsOfChart(calculatePillars(input), resolveBirthKst(input));
  const readings = possibleCharts(input).map((chart) => readingFlagsOfChart(chart.pillars, chart.birthKst));
  return Object.fromEntries(
    READING_FLAG_IDS.map((id) => {
      const first = readings[0]?.[id] ?? null;
      return [id, readings.every((reading) => reading[id] === first) ? first : null];
    })
  ) as ReadingFlags;
}

/** 오행 수가 같은 축. `elements`는 목화토금수 차례일 뿐 순위가 아니다. */
export interface FiveElementTie {
  count: number;
  elements: FiveElement[];
}

export interface FiveElementTies {
  /** 가장 적은 축. 둘 이상이면 «보완 첫째»는 동점이다. */
  fewest: FiveElementTie;
  /** `supplementPriority[0]`이 글자 차례로 정해졌는가. */
  tiedForFirst: boolean;
  /** 둘 이상이 같은 수인 축 전부, 적은 쪽부터. */
  groups: FiveElementTie[];
}

/** `analyzeFiveElements`의 순위는 동점을 목화토금수 차례로 가른다. 그 순위는 그대로 두고 동점만 따로 알린다. */
export function fiveElementTiesOf(distribution: FiveElementDistribution): FiveElementTies {
  const counts = [...new Set(FIVE_ELEMENTS.map((element) => distribution[element]))].sort((a, b) => a - b);
  const all = counts.map((count): FiveElementTie => ({ count, elements: FIVE_ELEMENTS.filter((element) => distribution[element] === count) }));
  const fewest = all[0] as FiveElementTie;
  return { fewest, tiedForFirst: fewest.elements.length > 1, groups: all.filter((group) => group.elements.length > 1) };
}
