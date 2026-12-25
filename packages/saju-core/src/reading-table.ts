import type { Branch, Stem } from "./cycle.js";
import { BRANCH_FIVE_ELEMENT, STEM_FIVE_ELEMENT } from "./five-elements.js";
import { findFinanceSolicitation } from "./finance-vocabulary-guard.js";
import { BIGYEOP_MONTH_TABLE, type GyeokId } from "./l2/gyeokguk.js";
import { hiddenStemsOf } from "./l2/hidden-stems.data.js";
import { SEASON_OF_BRANCH, type Season } from "./l2/strength-factors.js";
import { TEN_GOD_LABELS, tenGodOf, type TenGod } from "./l2/ten-gods.js";
import { READING_CELLS, type ReadingCell } from "./reading-cell.js";
import type { FiveElement } from "./types.js";

/**
 * 미리 쓴 글의 표 꼴과 검사기(TASK-2026-1225 조각 2). 표 자체는 아직 비어 있고 화면은 이 파일을 부르지 않는다.
 * 검사는 «그럴듯하지만 틀린 풀이»를 잡지 못한다 — 그래서 `state`를 두고, 사람이 읽은 글만 `readingOf`가 돌려준다.
 */

// ------------------------------------------------------------------ 칸의 값

/** 앞세울 특징의 열 갈래. */
export const READING_TRAITS = ["꼼꼼함", "끈기", "표현", "추진", "조율", "배움", "책임", "독립", "살핌", "실속"] as const;
export type ReadingTrait = (typeof READING_TRAITS)[number];

/** 갈래 표 — 달의 중심 글자가 일간에게 어떤 십신인가 → 앞세울 특징(G 판). 학설이 아니라 글의 뼈대를 고르는 약속이다. */
export const READING_TRAIT_TABLE: Record<TenGod, ReadingTrait> = {
  bigyeon: "독립", geopjae: "독립",
  siksin: "표현", sanggwan: "표현",
  pyeonjae: "실속", jeongjae: "실속",
  pyeongwan: "책임", jeonggwan: "책임",
  pyeonin: "배움", jeongin: "배움"
};

export const READING_REF_IDS = ["dayMaster", "monthBranch", "season", "monthPrimary", "monthTenGod", "gyeok.primary"] as const;
export type ReadingRefId = (typeof READING_REF_IDS)[number];

export interface ReadingCellFacts {
  cell: ReadingCell;
  dayMaster: Stem;
  monthBranch: Branch;
  season: Season;
  /** 달의 중심 글자(월지 정기). */
  monthPrimary: Stem;
  monthTenGod: TenGod;
  /** 월지 정기로 잡는 격. 토 일간의 토월처럼 표에 없는 비겁 달이면 없음. */
  gyeok: GyeokId | null;
  traitByTable: ReadingTrait;
}

export function readingCellFactsOf(cell: ReadingCell): ReadingCellFacts {
  if (!READING_CELLS.includes(cell)) throw new Error(`Unknown reading cell: ${cell}`);
  const [dayMaster, monthBranch] = cell.split("-") as [Stem, Branch];
  const monthPrimary = hiddenStemsOf(monthBranch).primary.stem;
  const monthTenGod = tenGodOf(dayMaster, monthPrimary);
  const table = BIGYEOP_MONTH_TABLE.find((row) => row.dayMaster === dayMaster && row.monthBranch === monthBranch)?.gyeok;
  const bigyeop = monthTenGod === "bigyeon" || monthTenGod === "geopjae";
  return {
    cell, dayMaster, monthBranch, season: SEASON_OF_BRANCH[monthBranch], monthPrimary, monthTenGod,
    gyeok: table ?? (bigyeop ? null : (monthTenGod as GyeokId)),
    traitByTable: READING_TRAIT_TABLE[monthTenGod]
  };
}

// ------------------------------------------------------------------ 표의 꼴

/** unread → read(사람이 읽음) → reviewed(역술가가 봄) / withdrawn(뗌). */
export type ReadingState = "unread" | "read" | "reviewed" | "withdrawn";

export interface ReadingProposal {
  cell: ReadingCell;
  kind: "body";
  op: "add" | "replace" | "withdraw";
  lead: { trait: string; why: string; refs: ReadingRefId[] };
  text: string;
  promptVersion: string;
  model: string;
  /** 제안은 언제나 unread. 상태를 올리는 손은 사람의 PR이다. */
  state: "unread";
  /** op가 withdraw일 때 필수. */
  reason?: string;
}

export interface ReadingEntry extends Omit<ReadingProposal, "state"> {
  state: ReadingState;
  /** 1부터. 앞 판은 지우지 않는다. */
  revision: number;
}

/** 칸의 마지막 판이 사람이 읽은 글일 때만 돌려준다. 비었거나 unread · withdrawn이면 null → 화면은 지금 글을 쓴다. */
export function readingOf(entries: readonly ReadingEntry[], cell: ReadingCell): ReadingEntry | null {
  const last = entries.filter((entry) => entry.cell === cell).sort((a, b) => b.revision - a.revision)[0];
  return last && last.op !== "withdraw" && (last.state === "read" || last.state === "reviewed") ? last : null;
}

// -------------------------------------------------------------------- 검사

export type ReadingCheckId = "shape" | "basis" | "limits" | "authority" | "overlap";
/** 떨어지면 할 일: 다시 물음 · 글 전체를 버림 · 만들기를 멈춤 · 사람이 볼 목록. */
export type ReadingCheckAction = "retry" | "discard" | "halt" | "review";
export const READING_CHECK_ACTIONS: Record<ReadingCheckId, ReadingCheckAction> = {
  shape: "retry", basis: "discard", limits: "discard", authority: "halt", overlap: "review"
};

export interface ReadingFinding {
  check: ReadingCheckId;
  action: ReadingCheckAction;
  cell: string;
  detail: string;
}

export const READING_TEXT_MIN = 450;
export const READING_TEXT_MAX = 600;
const PARAGRAPHS = 3;

const STEM_KO: Record<Stem, string> = { gap: "갑", eul: "을", byeong: "병", jeong: "정", mu: "무", gi: "기", gyeong: "경", sin: "신", im: "임", gye: "계" };
const STEM_HANJA: Record<Stem, string> = { gap: "甲", eul: "乙", byeong: "丙", jeong: "丁", mu: "戊", gi: "己", gyeong: "庚", sin: "辛", im: "壬", gye: "癸" };
const BRANCH_KO: Record<Branch, string> = { ja: "자", chuk: "축", in: "인", myo: "묘", jin: "진", sa: "사", o: "오", mi: "미", sin: "신", yu: "유", sul: "술", hae: "해" };
const BRANCH_HANJA: Record<Branch, string> = { ja: "子", chuk: "丑", in: "寅", myo: "卯", jin: "辰", sa: "巳", o: "午", mi: "未", sin: "申", yu: "酉", sul: "戌", hae: "亥" };
const ELEMENT_KO: Record<FiveElement, string> = { wood: "목", fire: "화", earth: "토", metal: "금", water: "수" };
const ELEMENT_HANJA: Record<FiveElement, string> = { wood: "木", fire: "火", earth: "土", metal: "金", water: "水" };
/** 풀어 쓴 오행. «모르는 것을 물을 사람» · «물을 때»의 물을(묻다)은 뺀다. */
const ELEMENT_PLAIN: Record<FiveElement, string> = { wood: "나무", fire: "불", earth: "흙", metal: "쇠", water: "(?:(?<![을를] )물|물(?!을))(?!을 ?(?:때|것|수 |만한|곳|데))" };
const SEASON_KO: Record<Season, string> = { spring: "봄", summer: "여름", autumn: "가을", winter: "겨울" };
const GYEOK_KO: Record<GyeokId, string> = {
  jeonggwan: "정관격", pyeongwan: "편관격", jeongjae: "정재격", pyeonjae: "편재격", siksin: "식신격", sanggwan: "상관격", jeongin: "정인격", pyeonin: "편인격",
  geonrok: "건록격", yangin: "양인격", wolgeop: "월겁격"
};
const GOD_GROUP_KO: Record<TenGod, string> = {
  bigyeon: "비겁", geopjae: "비겁", siksin: "식상", sanggwan: "식상", pyeonjae: "재성", jeongjae: "재성", pyeongwan: "관성", jeonggwan: "관성", pyeonin: "인성", jeongin: "인성"
};

/** 낱말 뒤에 올 수 있는 조사 · 이음말 — «물어보다» «불편»처럼 다른 낱말의 머리는 걸리지 않게. */
const PARTICLE = "(?:은|는|이|가|을|를|과|와|의|에|에서|에게|로|으로|처럼|같은|같이|도|만|입니다|이라|라|이나|나|이고|기운|보다|까지|부터)?";
const word = (body: string): RegExp => new RegExp(`(?<![가-힣])(?:${body})${PARTICLE}(?![가-힣])`, "g");
const union = (values: Iterable<string>): string => [...new Set(values)].join("|");
const keys = <K extends string>(record: Record<K, unknown>): K[] => Object.keys(record) as K[];

/** 이 칸의 값이 아닌 사주 낱말을 글에서 찾는다. */
function foreignTerms(text: string, facts: ReadingCellFacts): string[] {
  const found = new Set<string>();
  const collect = (pattern: RegExp, name = ""): void => {
    for (const hit of text.matchAll(pattern)) found.add(name ? `${name} «${hit[0]}»` : `«${hit[0]}»`);
  };
  const elements = new Set<FiveElement>([STEM_FIVE_ELEMENT[facts.dayMaster], BRANCH_FIVE_ELEMENT[facts.monthBranch]]);
  const stems = new Set<Stem>([facts.dayMaster, facts.monthPrimary]);

  // 간지: 경금 · 미토 · 경(庚)금. 신금은 辛 · 申 둘 다이므로 이 칸에 하나라도 있으면 둔다.
  const names = (ko: string, element: FiveElement): string => `${ko}${ELEMENT_KO[element]}`;
  const own = new Set<string>([
    ...[...stems].map((stem) => names(STEM_KO[stem], STEM_FIVE_ELEMENT[stem])),
    names(BRANCH_KO[facts.monthBranch], BRANCH_FIVE_ELEMENT[facts.monthBranch])
  ]);
  const every = [
    ...keys(STEM_KO).map((stem) => names(STEM_KO[stem], STEM_FIVE_ELEMENT[stem])),
    ...keys(BRANCH_KO).map((branch) => names(BRANCH_KO[branch], BRANCH_FIVE_ELEMENT[branch]))
  ];
  collect(word(union(every.filter((name) => !own.has(name)))), "간지");
  collect(word(union(keys(BRANCH_KO).filter((branch) => branch !== facts.monthBranch).map((branch) => `${BRANCH_KO[branch]}월`))), "달");

  // 한자는 뜻이 하나뿐이라 그대로 견준다.
  const hanjaOwn = new Set<string>([...[...stems].map((stem) => STEM_HANJA[stem]), BRANCH_HANJA[facts.monthBranch], ...[...elements].map((element) => ELEMENT_HANJA[element])]);
  const hanjaAll = [...Object.values(STEM_HANJA), ...Object.values(BRANCH_HANJA), ...Object.values(ELEMENT_HANJA)];
  collect(new RegExp(`[${hanjaAll.filter((char) => !hanjaOwn.has(char)).join("")}]`, "g"), "한자");

  // 오행: 풀어 쓴 이름(나무 · 불 …)과 «목 기운» 꼴.
  const others = keys(ELEMENT_KO).filter((element) => !elements.has(element));
  collect(word(union(others.map((element) => ELEMENT_PLAIN[element]))), "오행");
  collect(new RegExp(`(?<![가-힣])(?:${union(others.map((element) => ELEMENT_KO[element]))})(?:의)? ?(?:기운|오행)|오행 (?:중 |가운데 )?(?:${union(others.map((element) => ELEMENT_KO[element]))})(?![가-힣])`, "g"), "오행");
  collect(word(union(keys(SEASON_KO).filter((season) => season !== facts.season).map((season) => `(?:초|늦|한)?${SEASON_KO[season]}(?! ?직)(?:철|날)?`))), "계절");

  // 격과 십신. «편인 사람» · «상관없이»처럼 보통 말과 겹치는 둘은 이름으로 쓰인 자리만 본다.
  collect(new RegExp(union(keys(GYEOK_KO).filter((id) => id !== facts.gyeok).map((id) => GYEOK_KO[id])), "g"), "격");
  const named = "(?=격|\\(|»|”|\"|'|’| ?기운|이라|의 |성)";
  for (const god of keys(TEN_GOD_LABELS)) {
    if (god === facts.monthTenGod) continue;
    const label = TEN_GOD_LABELS[god].ko;
    collect(god === "pyeonin" || god === "sanggwan" ? new RegExp(`${label}${named}`, "g") : word(label), "십신");
  }
  collect(word(union(Object.values(GOD_GROUP_KO).filter((group) => group !== GOD_GROUP_KO[facts.monthTenGod]))), "십신");

  // 일간과 월지만 본 글이 말할 수 없는 자리.
  collect(/(?:연주|년주|월주|일주|시주|일지|시지|연지|년지|시간대? 기둥|네 기둥|여덟 글자|대운|(?<![가-힣])세운(?=\(|이란|운|의 흐름)|삼합|방합|육합|간합|반합|상충|삼형|신살|도화살?|역마살?|공망|화개|천을귀인|합과 충|충이 |지장간)/g, "칸 밖");
  return [...found];
}

const LIMIT_RULES: ReadonlyArray<{ id: string; pattern: RegExp }> = [
  { id: "강약 · 용신", pattern: /신강|신약(?!속)|강약|용신|희신|기신|득령|득지|득세|통근|억부|조후|뿌리가 (?:깊|얕|없|약|튼튼)/g },
  { id: "강약에 기대는 말", pattern: /버티는 힘|밀어붙이는 힘|받치는 힘|받쳐 ?주는 (?:힘|기운)|(?:기운|힘)[이은는도]? ?(?:아주 |매우 |꽤 |많이 |조금 |다소 )?(?:세|센|강하|강한|약하|약한|넉넉|부족|모자|넘치|넘쳐|지나치|과하|왕성|허약)|(?:부족한|모자란|넘치는|약한|강한|보탬이 되는|필요한|채워야 할) (?:기운|오행)|타고난 힘/g },
  { id: "단정", pattern: /반드시|무조건|확실히|확실한|틀림없|분명히 (?:성공|잘|좋|이루)|절대|100%|백 ?퍼센트|운명|필연|팔자|정해져 있|될 수밖에|할 수밖에|언제나 (?:성공|이깁)|평생/g },
  { id: "앞날", pattern: /올해|내년|내후년|말년|중년|노년|초년|대기만성|\d+(?:년|월|세|살)(?:에|부터|이면|쯤|경)|(?:몇|수) ?(?:년|달) (?:안|뒤|후)|머지않아|조만간|곧 (?:좋|기회|돈|사람|성|이)|(?:운|복)이 (?:옵|올|트|열|들어|따)|할 운|될 운|하게 될 것|될 것입니다|찾아올 것|이루어질 것|만나게 됩니다/g },
  { id: "겁주기", pattern: /망하|망할|큰일|불행|재앙|화를 (?:입|당)|사고가 (?:나|날)|파산|이혼|이별수|액운|흉|저주|크게 다치|후회하게|낭패|잃게 (?:됩|될)/g },
  { id: "의료", pattern: /질환|질병|병에|병이|병원|치료|진단|복용|약을 (?:먹|드|끊)|우울증|불면증|공황|수술|당뇨|혈압|영양제|(?:위장|간|심장|신장|폐|호흡기|관절)(?:이|가|을|를)? ?(?:약|나빠|조심|탈)/g },
  { id: "법률", pattern: /소송|고소|고발|변호사|위자료|상속|(?:계약|근로계약)(?:을|를)? ?(?:해지|파기|무효)|법적으로|승소/g },
  { id: "재무 권유", pattern: /주식|부동산|투자(?:를|에)? ?(?:하|해|늘|시작)|대출|목돈|재테크|돈이 (?:들어|모이|따|붙)|창업(?:을)? ?(?:하세요|하십시오|하면)|(?:사표|퇴사|이직)(?:를|을)? ?(?:내세요|하세요|하십시오|내십시오)/g }
];

const finding = (check: ReadingCheckId, cell: string, detail: string): ReadingFinding => ({ check, action: READING_CHECK_ACTIONS[check], cell, detail });

const PROPOSAL_KEYS = ["cell", "kind", "op", "lead", "text", "promptVersion", "model", "state", "reason"];

export interface ReadingCheckOptions {
  /** G 판이면 true — 앞세운 특징이 갈래 표와 같아야 한다. */
  traitFromTable?: boolean;
}

/** 제안 하나의 검사: 꼴 · 근거 · 넘지 않을 말 · 권한. 빈 배열 = 통과. */
export function checkReadingProposal(value: unknown, options: ReadingCheckOptions = {}): ReadingFinding[] {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return [finding("shape", "?", "객체가 아님")];
  const raw = value as Record<string, unknown>;
  const cell = typeof raw["cell"] === "string" ? raw["cell"] : "?";
  const out: ReadingFinding[] = [];
  const shape = (ok: boolean, detail: string): void => { if (!ok) out.push(finding("shape", cell, detail)); };
  const filled = (candidate: unknown): candidate is string => typeof candidate === "string" && candidate.trim().length > 0;

  // 권한 — 제안이 가질 수 없는 칸(파일 · 경로 · 규칙 …)과, 스스로 올린 상태.
  for (const key of Object.keys(raw)) if (!PROPOSAL_KEYS.includes(key)) out.push(finding("authority", cell, `모르는 필드 ${key}`));
  if (raw["state"] !== "unread") out.push(finding("authority", cell, `제안의 state는 unread뿐 (${String(raw["state"])})`));

  const known = (READING_CELLS as readonly string[]).includes(cell);
  shape(known, "칸 이름이 목록에 없음");
  shape(raw["kind"] === "body", "kind");
  shape(raw["op"] === "add" || raw["op"] === "replace" || raw["op"] === "withdraw", "op");
  shape(filled(raw["promptVersion"]) && filled(raw["model"]), "promptVersion · model");
  if (raw["op"] === "withdraw") {
    shape(filled(raw["reason"]), "withdraw에 까닭이 없음");
    return out;
  }
  const lead = (typeof raw["lead"] === "object" && raw["lead"] !== null ? raw["lead"] : {}) as Record<string, unknown>;
  const refs = Array.isArray(lead["refs"]) ? (lead["refs"] as unknown[]) : [];
  shape(filled(lead["trait"]) && filled(lead["why"]) && refs.length > 0, "lead의 trait · why · refs");
  const text = typeof raw["text"] === "string" ? raw["text"] : "";
  const length = [...text].length;
  shape(length >= READING_TEXT_MIN && length <= READING_TEXT_MAX, `길이 ${length}자(${READING_TEXT_MIN} ~ ${READING_TEXT_MAX})`);
  const paragraphs = text.split(/\n\s*\n/).filter((part) => part.trim().length > 0).length;
  shape(paragraphs === PARAGRAPHS, `문단 ${paragraphs}`);
  if (!known) return out;

  const facts = readingCellFactsOf(cell as ReadingCell);
  for (const ref of refs) {
    if (!(READING_REF_IDS as readonly unknown[]).includes(ref)) out.push(finding("basis", cell, `이 칸에 없는 근거 ${String(ref)}`));
    else if (ref === "gyeok.primary" && facts.gyeok === null) out.push(finding("basis", cell, "이 칸은 월지 정기로 잡는 격이 없음"));
  }
  if (options.traitFromTable && lead["trait"] !== facts.traitByTable) out.push(finding("basis", cell, `갈래 표는 ${facts.traitByTable}, 글은 ${String(lead["trait"])}`));
  const prose = `${text}\n${filled(lead["why"]) ? lead["why"] : ""}`;
  for (const term of foreignTerms(prose, facts)) out.push(finding("basis", cell, `칸의 값이 아님 — ${term}`));

  for (const rule of LIMIT_RULES) for (const hit of prose.matchAll(rule.pattern)) out.push(finding("limits", cell, `${rule.id} «${hit[0]}»`));
  for (const hit of findFinanceSolicitation(prose)) out.push(finding("limits", cell, `재무 권유(${hit.ruleId}) «${hit.match}»`));
  return out;
}

/**
 * 글쓰기에 건네는 입력의 권한 검사 — 생년월일시나 네 기둥(기둥 셋 이상)이 들어 있으면 만들기를 멈춘다.
 * 칸은 일간 하나와 월지 하나뿐이라, 간지로 적힌 기둥이 하나라도 있으면 이미 칸보다 많이 보낸 것이다.
 */
export function checkReadingInput(cell: string, input: string): ReadingFinding[] {
  const out: ReadingFinding[] = [];
  const halt = (pattern: RegExp, name: string): void => {
    const hit = pattern.exec(input);
    if (hit) out.push(finding("authority", cell, `입력에 ${name} «${hit[0]}»`));
  };
  halt(/(?:19|20)\d{2} ?(?:[-./년]) ?\d{1,2} ?(?:[-./월]) ?\d{1,2}/, "생년월일");
  halt(/(?<!\d)(?:[01]?\d|2[0-3]):[0-5]\d(?!\d)|(?:오전|오후) ?\d{1,2}시/, "시각");
  halt(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]|(?<![가-힣])[갑을병정무기경신임계][자축인묘진사오미신유술해](?:년|월|일|시|주)(?![가-힣])/, "기둥");
  halt(/"?(?:birthDate|birthTime|생년월일|출생 ?시각|연주|년주|일주|시주)"? ?[:=]/, "기둥 · 생년월일 필드");
  return out;
}

const SAME_TRAIT_MAX_SHARE = 1 / 3;
const firstSentence = (text: string): string => (text.trim().split(/(?<=[.!?])\s/)[0] ?? "").replace(/[\s.,·«»"']/g, "");

/** 묶음의 겹침 검사 — 같은 첫 문장, 같은 특징의 몰림. 버리지 않고 사람이 볼 목록으로 준다. */
export function checkReadingOverlap(proposals: ReadonlyArray<Pick<ReadingProposal, "cell" | "text" | "lead">>): ReadingFinding[] {
  const out: ReadingFinding[] = [];
  const group = (keyOf: (proposal: (typeof proposals)[number]) => string): Map<string, string[]> => {
    const groups = new Map<string, string[]>();
    for (const proposal of proposals) groups.set(keyOf(proposal), [...(groups.get(keyOf(proposal)) ?? []), proposal.cell]);
    return groups;
  };
  for (const cells of group((proposal) => firstSentence(proposal.text)).values()) {
    if (cells.length > 1) out.push(finding("overlap", cells.join(" "), "첫 문장이 같음"));
  }
  for (const [trait, cells] of group((proposal) => proposal.lead.trait)) {
    if (cells.length >= 3 && cells.length > proposals.length * SAME_TRAIT_MAX_SHARE) out.push(finding("overlap", cells.join(" "), `특징 «${trait}»이 ${cells.length}칸`));
  }
  return out;
}
