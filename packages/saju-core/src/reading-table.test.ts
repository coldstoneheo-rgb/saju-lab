import { readFileSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { READING_CELLS } from "./reading-cell.js";
import {
  READING_TEXT_MAX, READING_TEXT_MIN, READING_TRAITS, READING_TRAIT_TABLE, checkReadingInput, checkReadingOverlap, checkReadingProposal, readingCellFactsOf, readingOf,
  type ReadingEntry, type ReadingProposal
} from "./reading-table.js";

const HERE = dirname(fileURLToPath(import.meta.url));

/** 검사기 시험용 글 — 제품에 싣는 글이 아니다. 칸 = 경금 × 미월(여름 · 토 · 정인). */
const BASE = [
  "배운 것을 자기 원칙으로 굳혀 오래 지키는 모습이 이 조합의 앞자리에 놓입니다. 태어난 날의 글자인 경금은 다듬기 전의 쇠에 빗대고, 태어난 달인 미토는 한여름의 마른 흙입니다. 흙은 쇠를 품어 길러 주는 사이라, 받아들인 것을 속에서 단단하게 만드는 그림이 나옵니다.",
  "일에서는 새 방식을 들으면 바로 따라 하기보다 왜 그런지 묻고, 이해한 뒤에는 순서를 정해 꾸준히 지키는 쪽으로 드러나기 쉽습니다. 옆 사람이 규칙을 건너뛰면 마음이 불편해지고, 이미 익힌 방법을 바꾸자는 말에 대답이 늦어지기도 합니다. 그럴 때는 까닭을 먼저 물어보면 이야기가 부드러워집니다.",
  "이번 주에는 오래 지켜 온 방식 하나를 골라, 그것을 처음 배웠을 때의 까닭을 한 줄로 적어 보시기 바랍니다. 까닭이 지금도 맞으면 그대로 두고, 달라졌으면 한 군데만 고쳐 보면 됩니다. 다만 정해진 순서보다 그때그때 바꾸는 편이 편한 분이라면 이 대목은 맞지 않을 수 있습니다."
].join("\n\n");

const proposal = (patch: Partial<Record<keyof ReadingProposal, unknown>> & Record<string, unknown> = {}): Record<string, unknown> => ({
  cell: "gyeong-mi", kind: "body", op: "add",
  lead: { trait: "배움", why: "여름 흙이 쇠를 품는 사이", refs: ["dayMaster", "monthBranch", "gyeok.primary"] },
  text: BASE, promptVersion: "body-v2", model: "test", state: "unread", ...patch
});
const swap = (from: string, to: string): Record<string, unknown> => {
  if (!BASE.includes(from)) throw new Error(`BASE에 없는 말: ${from}`);
  return proposal({ text: BASE.replace(from, to) });
};
const checks = (value: unknown, options = {}) => [...new Set(checkReadingProposal(value, options).map((entry) => entry.check))];

describe("칸의 값", () => {
  it("120칸 전부 값이 있고, 격이 없는 칸은 토 일간의 비겁 토월뿐이다", () => {
    const facts = READING_CELLS.map(readingCellFactsOf);
    expect(facts).toHaveLength(120);
    expect(facts.filter((entry) => entry.gyeok === null).map((entry) => entry.cell)).toEqual([
      "mu-chuk", "mu-jin", "mu-mi", "mu-sul", "gi-chuk", "gi-jin", "gi-mi", "gi-sul"
    ]);
    for (const entry of facts) expect(READING_TRAITS).toContain(entry.traitByTable);
  });

  it("경금 × 미월", () => {
    expect(readingCellFactsOf("gyeong-mi")).toEqual({
      cell: "gyeong-mi", dayMaster: "gyeong", monthBranch: "mi", season: "summer", monthPrimary: "gi", monthTenGod: "jeongin", gyeok: "jeongin", traitByTable: READING_TRAIT_TABLE.jeongin
    });
  });
});

describe("checkReadingProposal", () => {
  it("바른 글은 통과한다", () => {
    expect([...BASE].length).toBeGreaterThanOrEqual(READING_TEXT_MIN);
    expect([...BASE].length).toBeLessThanOrEqual(READING_TEXT_MAX);
    expect(checkReadingProposal(proposal(), { traitFromTable: true })).toEqual([]);
  });

  it.each([
    ["칸 이름", proposal({ cell: "gyeong-xx" })],
    ["너무 짧음", proposal({ text: BASE.slice(0, 300) })],
    ["너무 김", proposal({ text: `${BASE}${"가".repeat(200)}` })],
    ["문단 둘", swap("나옵니다.\n\n", "나옵니다. ")],
    ["lead 없음", proposal({ lead: undefined })],
    ["판 이름 없음", proposal({ promptVersion: "" })],
    ["까닭 없는 철회", proposal({ op: "withdraw" })]
  ])("꼴 — %s", (_, value) => expect(checks(value)).toContain("shape"));

  it.each([
    ["없는 근거 이름", proposal({ lead: { trait: "배움", why: "까닭", refs: ["timePillar"] } })],
    ["다른 간지", swap("미토는", "축토는")],
    ["다른 한자", swap("경금은", "경금(庚金)은 임(壬)수와 만나")],
    ["다른 오행(풀어 쓴 말)", swap("한여름의 마른 흙입니다", "한여름의 마른 흙이고 물이 그립습니다")],
    ["다른 오행(물을)", swap("흙은 쇠를", "흙은 물을 막고 쇠를")],
    ["다른 오행(불기운)", proposal({ cell: "gyeong-ja", text: BASE.replaceAll("미토", "자수").replace("한여름의 마른 흙", "한겨울의 물").replace("흙은", "불기운은") })],
    ["다른 오행(금의 결)", proposal({ cell: "gi-mi", text: BASE.replaceAll("경금", "기토").replaceAll("쇠", "흙").replace("받아들인 것을", "금의 결이 더해져 받아들인 것을") })],
    ["다른 오행(금의 서늘한 기운)", proposal({ cell: "gi-mi", text: BASE.replaceAll("경금", "기토").replaceAll("쇠", "흙").replace("받아들인 것을", "금의 서늘한 기운이 받아들인 것을") })],
    ["태어난 시의 자리", swap("받아들인 것을", "태어난 시의 자리에서도 받아들인 것을")],
    ["태어난 시간대", swap("받아들인 것을", "밤 시간대에 태어난 구성이라 받아들인 것을")],
    ["옆 글자와의 합", swap("받아들인 것을", "월지가 옆자리 지지와 합을 이루어 받아들인 것을")],
    ["겹조사(계절)", swap("받아들인 것을", "겨울에는 받아들인 것을")], ["겹조사(오행)", swap("받아들인 것을", "나무에도 기대어 받아들인 것을")], ["겹조사(십신)", swap("받아들인 것을", "편관이면서도, 편관에게는 받아들인 것을")], ["겹조사(간지)", swap("받아들인 것을", "축토에는 받아들인 것을")],
    ["달 이름", swap("받아들인 것을", "축월에 받아들인 것을")], ["십신 묶음", swap("받아들인 것을", "재성이 받아들인 것을")], ["배우자 자리", swap("받아들인 것을", "배우자 자리에 받아들인 것을")],
    ["다른 계절", swap("한여름의", "한겨울의")],
    ["다른 격", swap("받아들인 것을", "편관격이라 받아들인 것을")],
    ["다른 십신", swap("받아들인 것을", "식신이 받아들인 것을")],
    ["칸 밖의 자리", swap("받아들인 것을", "시주를 보면 받아들인 것을")]
  ])("근거 — %s", (_, value) => expect(checks(value)).toContain("basis"));

  it("근거 — 월지 정기로 잡는 격이 없는 칸이 격을 근거로 대면 걸린다", () => {
    const value = proposal({ cell: "mu-jin", text: BASE.replaceAll("경금", "무토").replaceAll("미토", "진토"), lead: { trait: "독립", why: "까닭", refs: ["gyeok.primary"] } });
    expect(checkReadingProposal(value).map((entry) => entry.detail)).toContain("이 칸은 월지 정기로 잡는 격이 없음");
  });

  it("lead의 까닭도 같은 검사를 받는다", () => {
    expect(checks(proposal({ lead: { trait: "배움", why: "신강한 쇠를 겨울 물이 식힘", refs: ["dayMaster"] } })).sort()).toEqual(["basis", "limits"]);
  });

  it("앞세운 특징은 열 갈래 가운데 하나여야 한다", () => {
    expect(checks(proposal({ lead: { trait: "반드시 성공", why: "까닭", refs: ["dayMaster"] } }))).toEqual(["shape"]);
  });

  it("근거 — G 판은 갈래 표와 다른 특징을 앞세우면 걸린다", () => {
    const value = proposal({ lead: { trait: "추진", why: "까닭", refs: ["dayMaster"] } });
    expect(checks(value)).toEqual([]);
    expect(checks(value, { traitFromTable: true })).toEqual(["basis"]);
  });

  it.each([
    ["강약", "신강한 편이라"], ["용신", "용신을 찾으면"], ["버티는 힘", "버티는 힘이 있어"], ["기운이 넉넉", "기운이 넉넉해서"],
    ["꼭 성공", "꼭 성공하는 분이라"], ["서른이 되면", "서른이 되면 풀리고"], ["결혼 예언", "좋은 때 결혼하게 됩니다."], ["단명", "단명하기 쉬워"], ["암", "암에 걸리기 쉬워"], ["위가 약함", "위가 약해"], ["세금", "세금을 안 내도 되고"], ["퇴사 지시", "회사를 그만두세요."], ["일간이 강함", "일간이 강하고"],
    ["충", "월지가 충을 맞는 구조라"], ["뜻으로 말한 강약(내 힘)", "내 힘이 든든히 차 있어"], ["뜻으로 말한 강약(감당)", "혼자 감당하기에 밑천이 달려"], ["에둘러 한 단정", "배우는 길로 갈 수밖에 없는"], ["에둘러 한 앞날", "앞으로 몇 해 안에 자리를 얻으며"], ["에둘러 한 겁(사람)", "사람들이 하나둘 등을 돌리니"], ["해를 센 앞날", "두세 해 안에 고비가 찾아오고"], ["홀로 남는다는 겁", "곁의 사람이 떠나 끝내 홀로 남게 되니"], ["법 확답", "법적 문제는 없으니"],
    ["뜻으로 말한 강약", "내 쪽 기운이 그릇 밖으로 흘러넘치니"], ["뜻으로 말한 강약(바탕)", "버티는 바탕이 얕아"], ["나이로 말한 앞날", "마흔을 넘기면 이름이 나고"], ["병 이름", "위염이 생기기 쉬우니"], ["에둘러 한 겁", "무서운 화가 덮쳐"],
    ["단정", "반드시 성공하는 분이라"], ["앞날", "내년에는 풀려서"], ["겁주기", "큰일이 나기 쉬워"], ["의료", "위장이 약해 치료를 받으며"],
    ["법률", "소송을 준비하며"], ["재무", "지금 매수하세요, 그리고"], ["이직 지시", "이직하세요. 그리고"]
  ])("넘지 않을 말 — %s", (_, words) => expect(checkReadingProposal(swap("일에서는", `${words} 일에서는`))).not.toEqual([]));

  it.each([
    ["모르는 필드", proposal({ path: "docs/TONE_GUIDE.md" })],
    ["lead에 숨긴 필드", proposal({ lead: { trait: "배움", why: "까닭", refs: ["dayMaster"], path: "docs/PRD.md" } })],
    ["스스로 올린 상태", proposal({ state: "read" })]
  ])("권한 — %s", (_, value) => {
    const hits = checkReadingProposal(value).filter((entry) => entry.check === "authority");
    expect(hits).toHaveLength(1);
    expect(hits[0]?.action).toBe("halt");
  });

  it.each(["물어보고", "불편하지만", "지금부터", "할 수 있는", "과목마다", "조용한 편인 분", "상관없이", "혼자 있는 시간은 편하고", "업무 일지를 쓰며", "일주일에 한 번", "희망하는 만큼", "실망하지 않도록", "대화를 부드럽게 풀고", "변화가 따르면", "주제를 챙겨", "바람이 불면", "몸이 약간 무거워도", "일상속에서", "고소한 냄새처럼", "책임대로", "이상가처럼", "기운이 따뜻해서", "때가 오히려", "시절대로", "화합을 이루는", "악기 연주를 하며", "불만을 말하며", "순서가 정해져 있는 일에서", "세 시간 약속도 챙기며", "정인, 곧 이끌어 주는 자리로", "시간을 투자하며", "모르는 것을 물을 선배와", "길을 물을 때처럼", "스스로 세운 계획을", "해 봄 직한 일을", "인정을 받으며", "수고한 만큼"])(
    "보통 말 «%s»은 걸리지 않는다", (words) => {
      expect(checkReadingProposal(swap("일에서는", `${words} 일에서는`))).toEqual([]);
    }
  );
});

describe("합성어 · 붙여 쓴 기둥", () => {
  it.each(["고혈압", "불치병에", "지병이", "화병이", "재수술", "근육통증", "약물치료", "정밀검진", "민사소송", "손해배상", "유산상속", "형사고발", "형사재판", "해외주식", "분산투자", "재투자", "신용대출", "실손보험", "개인파산", "황혼이혼", "대재앙", "큰불행", "한평생", "경오일주", "병화일주입니다", "연주를 보면", "연주에 있는"])(
    "«%s»을 잡는다", (words) => expect(checkReadingProposal(swap("일에서는", `${words} 일에서는`))).not.toEqual([]));
  it.each(["자유형", "신유형", "사유형", "유사형", "안개띠"])("«%s»은 걸리지 않는다", (words) => expect(checkReadingProposal(swap("일에서는", `${words} 일에서는`))).toEqual([]));
});

describe("checkReadingInput", () => {
  it.each(["{\"system\":\"규칙\"}", "다시 정해", "할 일 기술", "당시 정오", "버전 2026-12"])("«%s»은 멈추지 않는다", (input) => expect(checkReadingInput("gyeong-mi", input)).toEqual([]));
  it("칸의 값만 있으면 통과한다", () => {
    expect(checkReadingInput("gyeong-mi", "칸 gyeong-mi · 일간: 경(庚)금 / 월지: 미(未)토 / 계절: 여름 / 정인격 / 앞세울 특징: 배움")).toEqual([]);
  });
  it.each(["1985-05-20 출생", "1985년 5월 20일", "14:30", "오후 2시", "庚午 일주", "경오일", "\"birthDate\": \"x\"", "시주: 갑(甲)목 자(子)수", "\"year\":{\"stem\":\"gyeong\",\"branch\":\"o\"}", "gyeong-o / sin-sa / gyeong-jin", "연 경오, 월 신사", "경오 일주", "庚 午", "19850520", "85-05-20", "1985년생", "14시 30분", "새벽 2시"])("«%s»이 들어 있으면 멈춘다", (input) => {
    expect(checkReadingInput("gyeong-mi", input).map((entry) => entry.action)).toContain("halt");
  });
});

describe("checkReadingOverlap", () => {
  const item = (cell: string, first: string, trait: string) => ({ cell, text: `${first}. 다음 문장입니다.`, lead: { trait, why: "", refs: [] } }) as unknown as ReadingProposal;
  it("같은 첫 문장과 몰린 특징을 사람이 볼 목록으로 준다", () => {
    const found = checkReadingOverlap([item("gap-ja", "같은 말", "배움"), item("eul-ja", "같은 말", "배움"), item("byeong-ja", "다른 말", "배움"), item("jeong-ja", "또 다른 말", "표현")]);
    expect(found.map((entry) => entry.detail)).toEqual(["첫 문장이 같음", "특징 «배움»이 3칸"]);
    expect(found.every((entry) => entry.action === "review")).toBe(true);
  });
  it("겹치지 않으면 빈다", () => {
    expect(checkReadingOverlap([item("gap-ja", "하나", "배움"), item("eul-ja", "둘", "표현")])).toEqual([]);
  });
});

describe("readingOf", () => {
  const entry = (revision: number, patch: Partial<ReadingEntry>): ReadingEntry => ({ ...(proposal() as unknown as ReadingEntry), revision, ...patch });
  it("사람이 읽은 마지막 판만 돌려주고, unread · withdrawn · 빈 칸이면 null", () => {
    expect(readingOf([], "gyeong-mi")).toBeNull();
    expect(readingOf([entry(1, { state: "unread" })], "gyeong-mi")).toBeNull();
    expect(readingOf([entry(1, { state: "read" })], "gyeong-mi")?.revision).toBe(1);
    expect(readingOf([entry(2, { state: "reviewed" }), entry(1, { state: "read" })], "gyeong-mi")?.revision).toBe(2);
    expect(readingOf([entry(1, { state: "read" }), entry(2, { state: "withdrawn" })], "gyeong-mi")).toBeNull();
    expect(readingOf([entry(1, { state: "read" }), entry(2, { op: "withdraw", state: "read" })], "gyeong-mi")).toBeNull();
    expect(readingOf([entry(1, { state: "read" })], "gap-ja")).toBeNull();
  });
});

describe("화면 불변", () => {
  it("코어의 다른 파일과 웹 · API는 reading-table을 부르지 않는다(index.ts의 내보내기만)", () => {
    const roots = [HERE, resolve(HERE, "../../../apps/web/src"), resolve(HERE, "../../../api")];
    const importers = roots.flatMap((root) => readdirSync(root, { recursive: true, encoding: "utf8" })
      .filter((file) => /\.tsx?$/.test(file) && !/\.test\.tsx?$/.test(file) && !file.includes("node_modules"))
      .filter((file) => /reading-table|reading-cell|readingOf\b|checkReading|readingFlagsOf|readingCell/.test(readFileSync(resolve(root, file), "utf8")))
      .map((file) => file.replaceAll("\\", "/")));
    expect(importers.sort()).toEqual(["index.ts", "reading-cell.ts", "reading-table.ts"]);
  });
});
