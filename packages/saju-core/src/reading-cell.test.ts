import { readFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { BRANCHES, STEMS, cyclePillar, monthPillarForSolarMonth, timePillarForDay, type Stem } from "./cycle.js";
import { FIVE_ELEMENTS, analyzeFiveElements } from "./five-elements.js";
import { calculatePillars, resolveBirthKst } from "./pillars.js";
import { NEAR_TERM_START_MINUTES, READING_CELLS, READING_FLAG_IDS, fiveElementTiesOf, readingCellOf, readingFlagsOf } from "./reading-cell.js";
import { SOLAR_MONTH_BOUNDARIES } from "./solar-terms.js";
import type { BirthInput, PillarsResult } from "./types.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const birth = (birthDate: string, birthTime?: string): BirthInput => ({ birthDate, sex: "other", timezone: "Asia/Seoul", ...(birthTime ? { birthTime } : {}) });
const flagsOf = (input: BirthInput) => readingFlagsOf(calculatePillars(input), resolveBirthKst(input));
const pillar = (value: string) => {
  const [stem, branch] = value.split("-") as [string, string];
  return { stem, branch };
};
const chart = (year: string, month: string, day: string, time?: string): PillarsResult => ({
  year: pillar(year), month: pillar(month), day: pillar(day), ...(time ? { time: pillar(time) } : {})
});
/** 절입 거리를 쓰지 않는 단언용 시각(월지와 맞지 않으면 nearTermStart는 null). */
const ANY_KST = resolveBirthKst(birth("1985-05-20", "12:00"));

describe("readingCellOf", () => {
  it("네 기둥 518,400 전수에서 칸이 정확히 120이고, 시주를 빼도 같은 칸이다", () => {
    const counts = new Map<string, number>();
    let total = 0;
    let differsWithoutTime = 0;
    for (let year = 0; year < 60; year += 1) for (let month = 0; month < 12; month += 1) for (let day = 0; day < 60; day += 1) {
      const three = { year: cyclePillar(year), month: monthPillarForSolarMonth(year + 4, month), day: cyclePillar(day) };
      const unknown = readingCellOf(three);
      for (let hour = 0; hour < 24; hour += 2) {
        const cell = readingCellOf({ ...three, time: timePillarForDay(three.day.stem as Stem, hour) });
        if (cell !== unknown) differsWithoutTime += 1;
        counts.set(cell, (counts.get(cell) ?? 0) + 1);
        total += 1;
      }
    }
    expect(total).toBe(518_400);
    expect(counts.size).toBe(120);
    expect([...counts.keys()].sort()).toEqual([...READING_CELLS].sort());
    expect(new Set(counts.values())).toEqual(new Set([4_320]));
    expect(differsWithoutTime).toBe(0);
  });

  it("실제 계산에서도 시각을 알든 모르든 같은 칸이다(절기 경계일은 엔진이 시각을 요구)", () => {
    let compared = 0;
    for (let day = Date.UTC(1984, 0, 1); day < Date.UTC(1986, 0, 1); day += 5 * 86_400_000) {
      const date = new Date(day).toISOString().slice(0, 10);
      let unknown: PillarsResult;
      try {
        unknown = calculatePillars(birth(date));
      } catch {
        continue;
      }
      for (const time of ["00:00", "11:59", "23:59"]) {
        expect(readingCellOf(calculatePillars(birth(date, time))), `${date} ${time}`).toBe(readingCellOf(unknown));
        compared += 1;
      }
    }
    expect(compared).toBeGreaterThan(400);
  });

  it("모르는 글자는 던진다", () => {
    expect(() => readingCellOf(chart("gap-ja", "byeong-xx", "gap-ja"))).toThrow(/Unknown reading cell/);
  });
});

describe("readingFlagsOf", () => {
  it("깃발은 일곱이고 늘 그 일곱만 준다", () => {
    expect(READING_FLAG_IDS).toHaveLength(7);
    expect(Object.keys(flagsOf(birth("1985-05-20", "12:00"))).sort()).toEqual([...READING_FLAG_IDS].sort());
  });

  // [깃발, 선 명식, 서지 않은 명식] — 바꾼 글자 하나가 그 깃발을 가른다.
  const CASES: Array<[Exclude<(typeof READING_FLAG_IDS)[number], "nearTermStart">, PillarsResult, PillarsResult]> = [
    ["dayStemCombined", chart("gi-chuk", "byeong-in", "gap-o", "gap-ja"), chart("jeong-chuk", "byeong-in", "gap-o", "gap-ja")],
    ["monthBranchFrame", chart("gap-sin", "byeong-ja", "gyeong-jin", "mu-in"), chart("gap-sin", "byeong-ja", "gyeong-in", "mu-in")],
    ["rootless", chart("gyeong-sul", "mu-ja", "gap-o", "gyeong-o"), chart("gyeong-sul", "mu-ja", "gap-o", "byeong-in")],
    ["climateEased", chart("byeong-o", "gyeong-ja", "gap-sul", "gap-ja"), chart("gyeong-o", "mu-ja", "gap-sul", "gap-ja")],
    ["monthBranchClashed", chart("gap-o", "byeong-ja", "gap-in", "gap-ja"), chart("gap-in", "byeong-ja", "gap-in", "gap-ja")],
    ["monthHiddenExposed", chart("gap-ja", "byeong-in", "gi-chuk", "gap-ja"), chart("byeong-ja", "sin-myo", "gi-chuk", "byeong-in")]
  ];
  it.each(CASES)("%s — 선 명식과 서지 않은 명식", (id, on, off) => {
    expect(readingFlagsOf(on, ANY_KST)[id]).toBe(true);
    expect(readingFlagsOf(off, ANY_KST)[id]).toBe(false);
  });

  it("투출은 일간 자신을 세지 않는다", () => {
    // 인월(무 · 병 · 갑)에 갑은 일간뿐.
    expect(readingFlagsOf(chart("gye-chuk", "eul-in", "gap-ja", "eul-chuk"), ANY_KST).monthHiddenExposed).toBe(false);
  });

  it("반합(두 글자)은 국으로 세지 않는다", () => {
    expect(readingFlagsOf(chart("gap-sin", "byeong-ja", "gyeong-o", "mu-in"), ANY_KST).monthBranchFrame).toBe(false);
  });

  it("절입 사흘 안 — 절 순간부터 4,320분 직전까지 서고, 4,320분에 내려간다", () => {
    const term = SOLAR_MONTH_BOUNDARIES.find((entry) => entry.startsAt.startsWith("1985-05")) as { startsAt: string };
    const at = (minutes: number) => {
      const iso = new Date(Date.parse(`${term.startsAt}:00Z`) + minutes * 60_000).toISOString();
      return flagsOf(birth(iso.slice(0, 10), iso.slice(11, 16))).nearTermStart;
    };
    expect(NEAR_TERM_START_MINUTES).toBe(4_320);
    expect([at(-1), at(0), at(NEAR_TERM_START_MINUTES - 1), at(NEAR_TERM_START_MINUTES)]).toEqual([false, true, true, false]);
  });

  it("시각을 모르면 — 정해진 깃발은 열두 시진 어디서나 같은 답이고, 갈리면 null이다", () => {
    let nulls = 0;
    for (let day = Date.UTC(1985, 0, 1); day < Date.UTC(1985, 6, 1); day += 9 * 86_400_000) {
      const date = new Date(day).toISOString().slice(0, 10);
      let unknown;
      try {
        unknown = flagsOf(birth(date));
      } catch {
        continue;
      }
      const known = Array.from({ length: 24 }, (_, hour) => flagsOf(birth(date, `${String(hour).padStart(2, "0")}:00`)));
      for (const id of READING_FLAG_IDS) {
        const answers = new Set(known.map((flags) => flags[id]));
        if (unknown[id] === null) nulls += 1;
        else expect(answers, `${date} ${id}`).toEqual(new Set([unknown[id]]));
      }
    }
    expect(nulls).toBeGreaterThan(0);
  });
});

describe("fiveElementTiesOf", () => {
  it("가장 적은 축이 둘 이상이면 동점이라고 알리고, 순위는 건드리지 않는다", () => {
    const pillars = chart("gap-ja", "byeong-in", "gap-ja", "gap-ja");
    const analysis = analyzeFiveElements(pillars);
    const ties = fiveElementTiesOf(analysis.distribution);
    expect(ties).toEqual({
      fewest: { count: 0, elements: ["earth", "metal"] },
      tiedForFirst: true,
      groups: [{ count: 0, elements: ["earth", "metal"] }]
    });
    expect(analysis.supplementPriority[0]).toBe("earth");
  });

  it("동점이 없으면 groups가 빈다", () => {
    expect(fiveElementTiesOf({ wood: 0, fire: 1, earth: 2, metal: 3, water: 4 })).toEqual({ fewest: { count: 0, elements: ["wood"] }, tiedForFirst: false, groups: [] });
  });

  it("supplementPriority의 첫째는 언제나 가장 적은 축 안에 있다", () => {
    for (const day of STEMS.keys()) for (const branch of BRANCHES.keys()) {
      const analysis = analyzeFiveElements({ year: cyclePillar(day), month: cyclePillar(branch), day: cyclePillar(day + branch) });
      const ties = fiveElementTiesOf(analysis.distribution);
      expect(ties.fewest.elements).toContain(analysis.supplementPriority[0]);
      expect(ties.fewest.elements).toEqual(FIVE_ELEMENTS.filter((element) => ties.fewest.elements.includes(element)));
    }
  });
});

describe("기본 응답 불변", () => {
  it("응답 · 리포트 · 계산 파일은 reading-cell을 부르지 않는다(index.ts의 내보내기만)", () => {
    const importers = readdirSync(HERE, { recursive: true, encoding: "utf8" })
      .filter((file) => file.endsWith(".ts") && !file.endsWith(".test.ts"))
      .filter((file) => /from "[^"]*reading-cell\.js"/.test(readFileSync(resolve(HERE, file), "utf8")));
    expect(importers).toEqual(["index.ts"]);
  });
});
