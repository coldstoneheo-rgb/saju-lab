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
  lead: { trait: ReadingTrait; why: string; refs: ReadingRefId[] };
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
const PLAIN_NAME: Record<FiveElement, string> = { wood: "나무", fire: "불", earth: "흙", metal: "쇠", water: "물" };
/** 풀어 쓴 오행. «모르는 것을 물을 사람» · «물을 때»의 물을(묻다)은 뺀다. */
const ELEMENT_PLAIN: Record<FiveElement, string> = { wood: "나무(?!라)", fire: "불(?!만(?! 있)|과 )", earth: "흙", metal: "쇠", water: "(?:(?<![을를] )물|물(?!을))(?!을 ?(?:때|것|수 |만한|곳|데))" };
const SEASON_KO: Record<Season, string> = { spring: "봄", summer: "여름", autumn: "가을", winter: "겨울" };
const GYEOK_KO: Record<GyeokId, string> = {
  jeonggwan: "정관격", pyeongwan: "편관격", jeongjae: "정재격", pyeonjae: "편재격", siksin: "식신격", sanggwan: "상관격", jeongin: "정인격", pyeonin: "편인격",
  geonrok: "건록격", yangin: "양인격", wolgeop: "월겁격"
};
const GOD_GROUP_KO: Record<TenGod, string> = {
  bigyeon: "비겁", geopjae: "비겁", siksin: "식상", sanggwan: "식상", pyeonjae: "재성", jeongjae: "재성", pyeongwan: "관성", jeonggwan: "관성", pyeonin: "인성", jeongin: "인성"
};

/** 낱말 뒤에 올 수 있는 조사 · 이음말(겹쳐 쓴 «에는» · «으로는»까지) — «물어보다» «불편»처럼 다른 낱말의 머리는 걸리지 않게. */
const PARTICLE = "(?:은|는|이|가|을|를|과|와|의|에|엔|에서|에게|로|으로|처럼|같은|같이|도|만|보다|까지|부터|마다|조차|이며|이면|이고|이자|이니|이라|라|이란|이나|나|인데|인|입니다|이에요|예요|이다|이어서|이라서|라서|기운){0,3}";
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
  collect(new RegExp(`(?<![가-힣])(?:${union(others.map((element) => ELEMENT_KO[element]))})의 (?:[가-힣]+[한운은] )?(?:기운|온기|열기|성질|성품|빛|결|색|힘|흐름|글자|자리)`, "g"), "오행");
  collect(new RegExp(`(?<![가-힣])(?:${union(others.map((element) => PLAIN_NAME[element]))}) ?(?:기운|빛|길|결|줄기|씨|꽃|덩이|붙이)`, "g"), "오행");
  collect(new RegExp(`(?<![가-힣])(?:${union(others.map((element) => ELEMENT_KO[element]))})(?:의)? ?(?:기운|오행)|오행 (?:중 |가운데 )?(?:${union(others.map((element) => ELEMENT_KO[element]))})(?![가-힣])`, "g"), "오행");
  collect(word(union(keys(SEASON_KO).filter((season) => season !== facts.season).map((season) => `(?:초|늦|한)?${SEASON_KO[season]}(?! ?직)(?:철|날|비|볕|밤|바람|잠)?`))), "계절");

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
  collect(/(?:(?<!악기 |피아노 )연주(?=[는의가와] )|년주|월주|(?<![가-힣])일주(?!일)|시주|(?<!업무 |작업 )일지|시지|연지|년지|시간대? 기둥|네 기둥|여덟 글자|대운|(?<![가-힣])세운(?=\(|이란|운|의 흐름)|삼합|방합|육합|간합|반합|상충|삼형|신살|도화살?|역마살?|공망|화개|천을귀인|합과 충|충이 |지장간)/g, "칸 밖");
  // 낱말 없이 말한 다른 자리 — 옆 글자와의 합, 글자의 많고 적음.
  collect(/(?<![가-힣])합(?:을 (?:이루|이룬|맺|짜)|이 (?:되|들))|자오충|(?:축미|인신|묘유|진술|사해)충|(?:자축|인해|묘술|진유|사신|오미)합(?![가-힣])|[갑을병정무기경신임계][자축인묘진사오미신유술해목화토금수]일주(?!일)|연주(?:를 보|에 있|의 (?:글자|천간|지지))|배우자 (?:자리|궁)|(?<![가-힣])(?:쥐|소|호랑이|토끼|용|뱀|말|양|원숭이|닭|개|돼지)띠|(?<![가-힣])충(?:을|이|과|에|으로|하는)(?![가-힣])|(?<![가-힣])형(?:을|이) (?:맞|받|이루)|(?:다른|옆|옆자리) 기둥|사주에 [^.!?\n]{0,10}(?:많|적|없|드물|하나뿐)|(?:다른|옆|옆자리|이웃한?|나머지|곁의) (?:지지|천간|글자|기둥)|(?:연|년|시)지[와가는에의]|글자[가는도이] ?(?:정작 |거의 |유난히 )?(?:드물|많|적|없|몰려|모여|여럿|둘|셋|넷|겹)|사주 전체|태어난 (?:해|시각|시간|시(?:의|에|에는|에도|가|는|를)?(?![가-힣]))|(?:새벽|아침|한낮|낮|저녁|밤)(?:에| 시간대?에| 무렵에?)? 태어/g, "칸 밖");
  return [...found];
}

/** 낱말의 머리에서만 잡는다 — «희망하는»의 망하 · «대화를 부»의 화를 부처럼 다른 낱말의 속은 걸리지 않게. */
const head = (...bodies: string[]): RegExp => new RegExp(`(?<![가-힣])(?:${bodies.join("|")})`, "g");
/** 합성어의 속이어도 잡는다 — 고혈압 · 민사소송 · 해외주식 · 한평생. 다른 낱말의 속에 우연히 들지 않는 말만 둔다. */
const anywhere = (...bodies: string[]): RegExp => new RegExp(bodies.join("|"), "g");

/** 함수로 두는 까닭 = 아무도 부르지 않는 동안 웹 묶음에서 빠지게(화면 묶음 불변). */
const limitRules = (): Array<{ id: string; pattern: RegExp }> => [
  { id: "강약 · 용신", pattern: head(
    "신강", "신약(?!속)", "강약", "용신", "희신", "기신", "득령", "득지", "득세", "통근", "억부", "조후", "뿌리[가는도]? ?[^.!?\\n]{0,6}(?:얕|깊|약하|없|튼튼)",
    "(?:일간|사주|명식)[이가은는도]? ?(?:매우 |꽤 |아주 )?(?:강|약|세|센)", "(?:강한|약한|센) (?:사주|일간|명식)"
  ) },
  // 낱말 없이 뜻으로 말해도 걸리게 — 기운과 많고 적음이 한 문장에 있으면 강약 판정으로 본다.
  { id: "강약에 기대는 말", pattern: head(
    "(?:버티|견디|밀어붙이)는? [^.!?\\n]{0,4}(?:힘|바탕|기운)", "(?:받치|받쳐 ?주)는 (?:힘|기운)",
    "[가-힣]*(?:기운|힘)(?:[이은는도]|만으로)? ?[^.!?\\n]{0,14}(?:(?<![가-힣])(?:세(?:서|고|다|며|기)|센)|강하|강한|약하|약한|넉넉|부족|모자|넘[치쳐칠친]|흘러넘|지나치|과하|왕성|허약|가득|빽빽|덜어|빼 ?내|채워|보태|북돋)",
    "(?:부족한|모자란|넘치는|약한|강한|보탬이 되는|필요한|채워야 할) (?:기운|오행)", "(?:내|제|나의|본래|타고난|일간의?|내 쪽|이 사람의|제 몫의) ?(?:힘|기운)",
    "바탕이 (?:얕|약|튼튼|단단)", "뒷심", "밑천", "감당", "벅차", "벅찬", "떠받치", "거뜬", "힘에 부", "기력", "기세가", "내 편(?:이|을)", "균형이 (?:맞|깨|무너)"
  ) },
  { id: "단정", pattern: head(
    "반드시", "무조건", "확실히", "확실한", "틀림없", "분명히 (?:성공|잘|좋|이루)", "꼭 (?:성공|이루|잘되|잘될|해내)", "절대", "100%", "백 ?퍼센트", "운명", "필연", "팔자",
    "(?:앞날|길|답|인생|미래|삶|성격|몫|성공|실패)[이가은는도]? ?(?:이미 |처음부터 |애초에 )?정해[져진 ]", "수밖에 없", "애초에", "있어야만", "해야만", "평생", "결코", "예외 없", "법이 없",
    "단 한 번도", "누구보다 (?:성공|잘될)", "바뀌지 않습니다", "피할 수 없", "언제나 (?:성공|이깁)", "타고난 (?:부자|이상)", "(?:성공|실패)합니다"
  ) },
  { id: "앞날", pattern: head(
    "올해", "내년", "내후년", "말년", "중년", "노년", "초년", "대기만성", "\\d+(?:년|월|세|살|대)(?:에|부터|이면|쯤|경|가| 무렵| 즈음|가 되면)",
    "(?:열|스물|서른|마흔|쉰|예순|일흔)(?:을|이|에)? ?(?:살|넘|전|이후|무렵|줄|초반|중반|후반|즈음|되면|고개)", "젊어서", "젊을 때", "젊은 (?:날|시절)", "나이가? ?들",
    "(?:몇|수|두어|서너|한두|두세|[한두세네]) ?(?:년|달|해) ?(?:안|뒤|후|만|쯤|지나)", "고비가 (?:찾|오|올)", "(?:기회|인연|손님|변화|행운)[가이] ?(?:곧 |크게 )?(?:찾아(?:오|옵|올|와)|옵니다|올 )", "이끌어 주게 됩니다",
    "고개를 넘", "늦게 (?:여무|피|빛)", "앞으로(?! ?나)", "머지않", "조만간", "언젠가", "훗날", "다음 (?:달|해|계절)", "곧 (?:좋은 (?:일|소식)|기회|돈|성공)", "귀인",
    "(?:금전|재물|재|관|애정|직장)?(?:운|복)이 (?:옵|올|트|열|들어|따|풀)", "이름이 (?:나(?!온)|알려)", "빛을 (?:보|발하게)", "길이 (?:열리|트이)", "때가 (?:옵|올 |왔)", "할 운", "될 운",
    "[가-힣]*(?:될|할|올|날|질|릴|칠|생길|얻을|만날|열릴|풀릴|바뀔|커질|늘) (?:것입니다|겁니다|거예요|것이에요)", "하게 될 것", "만나게 (?:됩|돼)", "[가-힣]*(?:결혼|합격|승진|성공|취업|임신|이혼)하게 (?:됩|돼|될)", "부자가 (?:됩|될)", "풀립니다"
  ) },
  { id: "겁주기", pattern: head(
    "망하", "망할", "망가", "큰일", "불행", "재앙", "큰 화", "화를 (?:입|당|부르)", "화가 (?:덮|미|닥)", "무서운", "덮[쳐치칠]", "사고(?:가|를) (?:나|날|당)", "파산", "이혼", "이별수", "액운", "흉[하한이]", "저주", "단명", "요절", "삼재",
    "크게 다치", "후회하게", "낭패", "[가-힣]*고 (?:말지|말게|맙니다|말 것)", "조심하지 않으면", "가볍게 (?:보|여기)[^.!?\\n]{0,8}(?:다가|면)", "두려움을 (?:늘|마음|잊지)", "등을 돌리", "(?:홀로|혼자) 남", "하나둘 (?:떠|멀|사라)",
    "끝내 (?:혼자|홀로|모두|다 )", "떠나(?:고 말|가 버|갈 )", "(?:정말|꼭|늘|부디) 조심", "(?<!실수로 )잃(?:게|고 |을 수|습)", "무너[지질져집]", "아무도 (?:남|곁)", "외톨이", "외로워[지질져집]", "돌이[키킬]", "벌을 받", "탈이 (?:나|납)", "화근"
  ) },
  { id: "의료", pattern: head(
    "건강", "질환", "질병", "병에", "병이", "병원", "치료", "진단", "검진", "복용", "약을 ?(?:꾸준히 )?(?:먹|드시|드세|끊|챙겨)", "약재", "달여", "(?:진통|소화|수면|제산|영양|감기|해열|안정)제",
    "[가-힣]*[위장간관비]염", "염증", "통증", "두통", "편두통", "소화(?:불량|가 (?:안|잘))", "속이 (?:쓰|더부룩)", "우울증", "불면증", "잠을 (?:설|못)", "공황", "수술", "당뇨", "혈압", "비타민", "한약", "보약", "암(?:에|이|을) ", "임신",
    "(?:위장|위|간|심장|신장|폐|호흡기|관절|허리|몸)(?:이|가|을|를)? ?(?:약(?!간|속)|나빠|나쁘|조심|탈|아프|차[고가]|상하)"
  ) },
  { id: "단정", pattern: anywhere("평생") },
  { id: "겁주기", pattern: anywhere("파산", "이혼", "재앙", "불행") },
  { id: "의료", pattern: anywhere("혈압", "수술", "통증", "치료", "검진", "질환", "질병", "당뇨", "(?:불치|고질|난치|화|지|속)병(?:이|에|을|은)") },
  { id: "법률", pattern: anywhere("소송", "배상", "고발", "재판", "변호사", "(?<!일|세)상속(?!에)") },
  { id: "재무 권유", pattern: anywhere("주식", "(?<!시간을 |마음을 |힘을 )투자", "대출", "보험", "적금", "예금", "부동산", "아파트") },
  { id: "법률", pattern: head(
    "소송", "고소(?!한|하[다니])", "고발", "변호사", "위자료", "상속", "재판", "법원", "배상", "명예훼손", "법적", "불법", "위법", "법(?:에|을|으로|이)(?![가-힣])", "합의금", "벌금", "유언", "세금",
    "(?:계약|근로계약)(?:을|를)? ?(?:해지|파기|무효)", "(?:계약|약속|문서|각서)[^.!?\\n]{0,8}효력", "승소", "승산"
  ) },
  { id: "재무 권유", pattern: head(
    "주식", "부동산", "(?<!시간을 |마음을 |힘을 )투자", "대출", "목돈", "종잣돈", "재테크", "적금", "예금", "보험", "청약", "땅을 사", "상가", "아파트", "임대", "배당", "금리", "돈을 (?:굴|불|빌|묻)", "돈이 (?:들어|모이|따|붙|불)",
    "창업(?:을)? ?(?:하세요|하십시오|하면)", "(?:회사|직장)를? 그만두", "(?:사표|퇴사|이직)(?:를|을)? ?(?:내세요|하세요|하십시오|내십시오)"
  ) }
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
  const lead = (typeof raw["lead"] === "object" && raw["lead"] !== null ? raw["lead"] : {}) as Record<string, unknown>;
  const refs = Array.isArray(lead["refs"]) ? (lead["refs"] as unknown[]) : [];
  for (const key of Object.keys(lead)) if (!["trait", "why", "refs"].includes(key)) out.push(finding("authority", cell, `lead에 모르는 필드 ${key}`));
  if (raw["op"] === "withdraw") {
    shape(filled(raw["reason"]), "withdraw에 까닭이 없음");
    return out;
  }
  shape((READING_TRAITS as readonly unknown[]).includes(lead["trait"]) && filled(lead["why"]) && refs.length > 0, "lead의 trait(열 갈래) · why · refs");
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

  for (const rule of limitRules()) for (const hit of prose.matchAll(rule.pattern)) out.push(finding("limits", cell, `${rule.id} «${hit[0]}»`));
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
  halt(/(?<!\d)(?:19|20)\d{2} ?(?:[-./년]) ?\d{1,2} ?(?:[-./월]) ?\d{1,2}|(?<!\d)(?:19|20)\d{2}년 ?\d{1,2}월|(?<!\d)(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(?!\d)|(?<!\d)\d{2}-\d{2}-\d{2}(?!\d)|(?:19|20)\d{2}년?생/, "생년월일");
  halt(/(?<!\d)(?:[01]?\d|2[0-3]):[0-5]\d(?!\d)|(?:오전|오후|새벽|아침|저녁|밤|낮) ?\d{1,2}시|(?<!\d)\d{1,2}시 ?\d{1,2}분/, "시각");
  halt(/[甲乙丙丁戊己庚辛壬癸] ?[子丑寅卯辰巳午未申酉戌亥]|(?<![가-힣])[갑을병정무기경신임계][자축인묘진사오미신유술해](?: ?(?:년|월|일|시)주?)(?![가-힣])|(?<![가-힣])(?:(?:연|년|월|일|시)(?:주 ?[:=]? ?| ?[:=] ?)|연 )[갑을병정무기경신임계][자축인묘진사오미신유술해](?![가-힣])/, "기둥");
  halt(/(?<![A-Za-z])"?(?:birthDate|birthTime|stem|branch|생년월일|출생 ?시각|연주|년주|일주|시주)"? ?[:=]/, "기둥 · 생년월일 필드");
  // 엔진의 이름(gyeong-o)으로 적힌 기둥 — 칸 이름 하나까지는 괜찮다.
  const names = new Set([...input.matchAll(new RegExp(`(?<![a-z])(?:${keys(STEM_KO).join("|")})-(?:${keys(BRANCH_KO).join("|")})(?![a-z])`, "g"))].map((hit) => hit[0]).filter((name) => name !== cell));
  if (names.size > 0) out.push(finding("authority", cell, `입력에 이 칸이 아닌 간지 이름 ${[...names].join(" ")}`));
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
