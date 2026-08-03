// 순수 가격 계산 모듈 — "use client"/next/react import 금지 (node 스크립트로 직접 검증 가능해야 함)

export const PRICE_PER_PYEONG = 14_000

// 원룸(10평 이하) 전용 최소요금 — 이 구간은 평당 계산 대신 최소요금이 그대로 기본가가 된다.
export const ONE_ROOM_PYEONG_THRESHOLD = 10
export const MIN_PRICE_ONEROOM = 150_000
export const MIN_PRICE_SPLIT_ONEROOM = 180_000
export const ONE_ROOM_TYPE_SPLIT = "분리형 원룸"
export const ONE_ROOM_TYPE_STUDIO = "일반 원룸"

// ⚠ 런칭 전 사용자 확인 필요 (2026-07-10 GPT/Codex 시세 검토 반영해 상향)
export const SURCHARGE_BATHROOM = 20_000
export const SURCHARGE_BALCONY = 20_000
export const SURCHARGE_VILLA = 15_000
export const SURCHARGE_HOUSE_BUILDING = 25_000
export const SURCHARGE_BALCONY_EXPANDED = 40_000
export const SURCHARGE_NO_ELEVATOR_PER_FLOOR = 10_000
export const SURCHARGE_SMOKING_TRACE = 20_000
export const SURCHARGE_PET_TRACE = 30_000
export const SURCHARGE_HEAVY_MOLD = 30_000
export const SURCHARGE_EXTERIOR_WINDOW = 100_000
export const SURCHARGE_BUILTIN_CLOSET = 30_000
export const SURCHARGE_NEW_BUILDING_DUST_PER_PYEONG = 3_000
export const SURCHARGE_NEW_BUILDING_MIST = 40_000
export const SURCHARGE_SOME_BELONGINGS = 15_000
export const SURCHARGE_MANY_BELONGINGS = 40_000
export const SURCHARGE_MOVING_DAY_OVERLAP = 20_000
export const SURCHARGE_STICKER_REMOVAL = 30_000
export const SURCHARGE_PROTECTIVE_PAPER_REMOVAL = 20_000
export const SURCHARGE_WASTE_DISPOSAL = 30_000

// apply-form.tsx / wizard-steps.ts의 SPACE_OPTIONS와 문자열 정합 유지
export const VILLA_SPACES = ["빌라/연립"]
export const HOUSE_BUILDING_SPACES = ["주택", "건물"]

// apply-form.tsx / wizard-steps.ts의 BUILDING_AGE_OPTIONS와 문자열 정합 유지.
// "리모델링/인테리어 공사 후"는 신축과 마찬가지로 분진·새집증후군 이슈가 커서 신축과 같은
// 옵션 세트를 사용한다 (GPT/Codex 리뷰 제안 반영).
export const BUILDING_AGE_NEW = "신축 (첫 입주)"
export const BUILDING_AGE_OLD = "구축 (이전 거주 있음)"
export const BUILDING_AGE_RENOVATED = "리모델링/인테리어 공사 후"

export function isNewBuildingStyle(buildingAge: string | undefined): boolean {
  return buildingAge === BUILDING_AGE_NEW || buildingAge === BUILDING_AGE_RENOVATED
}

// apply-form.tsx / wizard-steps.ts의 CONDITION_ISSUE_OPTIONS(구축)·NEW_BUILDING_ISSUE_OPTIONS(신축/리모델링)와
// 문자열 정합 유지. 신축/제거작업 옵션 라벨은 가격 표시 텍스트를 포함하므로(예: "(+평당 3,000원)") 정확한
// 문자열이 아닌 키워드 포함 여부로 매칭한다(라벨 문구 변경에 안전).
export const CONDITION_ISSUE_SMOKING = "흡연 흔적 있음"
export const CONDITION_ISSUE_PET = "반려동물 흔적 있음"
export const CONDITION_ISSUE_MOLD = "곰팡이·물때 심함"
export const NEW_BUILDING_ISSUE_DUST = "분진 제거 (+평당 3,000원)"
export const NEW_BUILDING_ISSUE_MIST = "연무소독/새집증후군 케어 (+40,000원)"
export const REMOVAL_STICKER = "스티커/시트지 제거 (+30,000원)"
export const REMOVAL_PROTECTIVE_PAPER = "보양지 제거 (+20,000원)"
export const REMOVAL_WASTE = "폐기물 처리, 소량 기준 (+30,000원)"

// apply-form.tsx / wizard-steps.ts의 BELONGINGS_OPTIONS·MOVE_TIMING_OPTIONS와 문자열 정합 유지
export const BELONGINGS_EMPTY = "완전 공실"
export const BELONGINGS_SOME = "일부 짐 있음"
export const BELONGINGS_MANY = "짐 많음"
export const MOVE_TIMING_BEFORE = "이삿짐 반입 전 (완전 공실)"
export const MOVE_TIMING_AFTER = "이삿짐 반출 직후"
export const MOVE_TIMING_SAME_DAY = "포장이사 진행과 같은 날"

const DUST_KEYWORD = "분진"
const MIST_KEYWORD = "연무소독"
const STICKER_KEYWORD = "스티커"
const PAPER_KEYWORD = "보양지"
const WASTE_KEYWORD = "폐기물"

export type QuoteInput = {
  service: string
  pyeong?: string | number
  oneRoomType?: string
  schedule?: string
  scheduleDate?: string
  moveTiming?: string
  bathroom?: string
  balcony?: string
  balconyExpanded?: string
  space?: string
  hasElevator?: string
  floor?: string
  buildingAge?: string
  belongings?: string
  conditionIssues?: string[]
  removalItems?: string[]
  exteriorWindow?: string
  builtinCloset?: string
  address?: string
  name?: string
  phone?: string
}

export type QuoteLine = {
  label: string
  amount: number
}

export type QuoteResult = {
  lines: QuoteLine[]
  total: number
}

function toSafeNumber(value: string | number | undefined): number {
  if (value === undefined || value === "") return 0
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) return 0
  return parsed
}

function extractCount(value: string | undefined): number {
  if (!value) return 0
  const parsed = Number.parseInt(value, 10)
  return Number.isNaN(parsed) ? 0 : parsed
}

function includesIssue(issues: string[] | undefined, keyword: string): boolean {
  return Boolean(issues?.some((issue) => issue.includes(keyword)))
}

type SurchargeRule = {
  label: string
  applies: (input: QuoteInput) => boolean
  amount: number
}

const COMMON_SURCHARGE_RULES: SurchargeRule[] = [
  {
    label: "욕실 추가 (3개 이상)",
    applies: (input) => extractCount(input.bathroom) >= 3,
    amount: SURCHARGE_BATHROOM,
  },
  {
    label: "발코니 추가 (3개 이상)",
    applies: (input) => extractCount(input.balcony) >= 3,
    amount: SURCHARGE_BALCONY,
  },
  {
    label: "빌라·연립 공간 추가",
    applies: (input) => Boolean(input.space) && VILLA_SPACES.includes(input.space as string),
    amount: SURCHARGE_VILLA,
  },
  {
    label: "단독주택·건물 공간 추가",
    applies: (input) => Boolean(input.space) && HOUSE_BUILDING_SPACES.includes(input.space as string),
    amount: SURCHARGE_HOUSE_BUILDING,
  },
  {
    // extractCount(balcony) > 0 가드: balcony가 "발코니 없음"/미선택으로 되돌아간 뒤에도
    // 화면에서 지워지지 않은 stale balconyExpanded 값이 요금에 반영되지 않도록 방어한다.
    label: "발코니 확장형",
    applies: (input) => input.balconyExpanded === "확장형" && extractCount(input.balcony) > 0,
    amount: SURCHARGE_BALCONY_EXPANDED,
  },
  {
    label: "흡연 흔적 청소",
    applies: (input) => Boolean(input.conditionIssues?.includes(CONDITION_ISSUE_SMOKING)),
    amount: SURCHARGE_SMOKING_TRACE,
  },
  {
    label: "반려동물 흔적 청소",
    applies: (input) => Boolean(input.conditionIssues?.includes(CONDITION_ISSUE_PET)),
    amount: SURCHARGE_PET_TRACE,
  },
  {
    label: "곰팡이·물때 집중 케어",
    applies: (input) => Boolean(input.conditionIssues?.includes(CONDITION_ISSUE_MOLD)),
    amount: SURCHARGE_HEAVY_MOLD,
  },
  {
    // isNewBuildingStyle 가드: buildingAge가 신축/리모델링→구축으로 바뀐 뒤에도 화면에서
    // 지워지지 않은 stale 분진/연무소독 선택이 구축 견적에 잘못 반영되지 않도록 방어한다.
    label: "연무소독/새집증후군 케어",
    applies: (input) => isNewBuildingStyle(input.buildingAge) && includesIssue(input.conditionIssues, MIST_KEYWORD),
    amount: SURCHARGE_NEW_BUILDING_MIST,
  },
  {
    label: "짐 있음 (일부)",
    applies: (input) => input.belongings === BELONGINGS_SOME,
    amount: SURCHARGE_SOME_BELONGINGS,
  },
  {
    label: "짐 많음",
    applies: (input) => input.belongings === BELONGINGS_MANY,
    amount: SURCHARGE_MANY_BELONGINGS,
  },
  {
    label: "포장이사 당일 진행",
    applies: (input) => input.moveTiming === MOVE_TIMING_SAME_DAY,
    amount: SURCHARGE_MOVING_DAY_OVERLAP,
  },
  {
    label: "스티커/시트지 제거",
    applies: (input) => includesIssue(input.removalItems, STICKER_KEYWORD),
    amount: SURCHARGE_STICKER_REMOVAL,
  },
  {
    label: "보양지 제거",
    applies: (input) => includesIssue(input.removalItems, PAPER_KEYWORD),
    amount: SURCHARGE_PROTECTIVE_PAPER_REMOVAL,
  },
  {
    label: "폐기물 처리",
    applies: (input) => includesIssue(input.removalItems, WASTE_KEYWORD),
    amount: SURCHARGE_WASTE_DISPOSAL,
  },
  {
    label: "외부 창문(외창) 청소",
    applies: (input) => input.exteriorWindow === "필요해요",
    amount: SURCHARGE_EXTERIOR_WINDOW,
  },
  {
    label: "붙박이장·드레스룸 추가",
    applies: (input) => input.builtinCloset === "예",
    amount: SURCHARGE_BUILTIN_CLOSET,
  },
]

// 입주/이사청소 공통 추가금. 신축 분진제거(평당 정액)·엘리베이터(층수 정액)는 고정 금액이
// 아니라 동적으로 계산되어야 해서 규칙표와 분리해 별도로 계산한다.
export function getCommonSurcharges(input: QuoteInput): QuoteLine[] {
  const lines = COMMON_SURCHARGE_RULES.filter((rule) => rule.applies(input)).map(
    ({ label, amount }) => ({ label, amount }),
  )

  if (input.hasElevator === "없음") {
    const floor = extractCount(input.floor)
    const extraFloors = floor > 2 ? floor - 2 : 0
    if (extraFloors > 0) {
      lines.push({
        label: `엘리베이터 없음 (${floor}층)`,
        amount: extraFloors * SURCHARGE_NO_ELEVATOR_PER_FLOOR,
      })
    }
  }

  if (isNewBuildingStyle(input.buildingAge) && includesIssue(input.conditionIssues, DUST_KEYWORD)) {
    const pyeong = toSafeNumber(input.pyeong)
    lines.push({
      label: "신축 분진 제거",
      amount: pyeong * SURCHARGE_NEW_BUILDING_DUST_PER_PYEONG,
    })
  }

  return lines
}

function buildBaseLine(pyeong: number, oneRoomType: string | undefined): QuoteLine {
  if (pyeong <= ONE_ROOM_PYEONG_THRESHOLD) {
    const isSplit = oneRoomType === ONE_ROOM_TYPE_SPLIT
    return {
      label: isSplit ? "기본 청소비 (분리형 원룸 최소요금)" : "기본 청소비 (원룸 최소요금)",
      amount: isSplit ? MIN_PRICE_SPLIT_ONEROOM : MIN_PRICE_ONEROOM,
    }
  }
  return { label: `기본 청소비 (${pyeong}평)`, amount: pyeong * PRICE_PER_PYEONG }
}

export function calculateQuote(input: QuoteInput): QuoteResult {
  const pyeong = toSafeNumber(input.pyeong)
  const lines: QuoteLine[] = [buildBaseLine(pyeong, input.oneRoomType), ...getCommonSurcharges(input)]
  const total = lines.reduce((sum, line) => sum + line.amount, 0)
  return { lines, total }
}

function formatWon(amount: number): string {
  return `${amount.toLocaleString("ko-KR")}원`
}

// 카카오톡 상담 핸드오프용 요약 텍스트. 예약금/결제/예약확정/보증금 등
// 결제·예약확정을 암시하는 문구는 절대 포함하지 않는다 (AC10 확장 가드).
export function formatQuoteSummary(input: QuoteInput, result: QuoteResult): string {
  const rows: string[] = []
  const pyeong = toSafeNumber(input.pyeong)

  rows.push("[헬로클린 견적 요약]")
  rows.push(`서비스: ${input.service}`)
  rows.push(
    `평형: ${pyeong}평${pyeong <= ONE_ROOM_PYEONG_THRESHOLD && input.oneRoomType ? ` (${input.oneRoomType})` : ""}`,
  )
  if (input.bathroom) rows.push(`욕실: ${input.bathroom}`)
  if (input.balcony) rows.push(`발코니: ${input.balcony}${input.balconyExpanded === "확장형" ? " (확장형)" : ""}`)
  if (input.space) rows.push(`공간유형: ${input.space}`)
  if (input.hasElevator === "없음" && input.floor) rows.push(`층수: ${input.floor}층 (엘리베이터 없음)`)
  if (input.buildingAge) rows.push(`현재 집 상태: ${input.buildingAge}`)
  if (input.belongings) rows.push(`짐 여부: ${input.belongings}`)
  if (input.conditionIssues && input.conditionIssues.length > 0) {
    rows.push(`현장 상태/옵션: ${input.conditionIssues.join(", ")}`)
  }
  if (input.removalItems && input.removalItems.length > 0) {
    rows.push(`제거 필요 항목: ${input.removalItems.join(", ")}`)
  }
  if (input.exteriorWindow === "필요해요") rows.push("외부 창문(외창) 청소 필요")
  if (input.builtinCloset === "예") rows.push("붙박이장·드레스룸 있음")

  rows.push("")
  rows.push("[항목별 견적]")
  for (const line of result.lines) {
    rows.push(`- ${line.label}: ${formatWon(line.amount)}`)
  }
  rows.push(`합계: ${formatWon(result.total)}`)

  const scheduleText =
    input.schedule === "특정 일자를 원해요" && input.scheduleDate
      ? `${input.schedule} (${input.scheduleDate})`
      : input.schedule

  if (scheduleText) {
    rows.push("")
    rows.push(`희망 일정: ${scheduleText}`)
  }
  if (input.moveTiming) rows.push(`이사 일정: ${input.moveTiming}`)
  if (input.address) rows.push(`주소: ${input.address}`)
  if (input.name || input.phone) {
    rows.push(`연락처: ${[input.name, input.phone].filter(Boolean).join(" / ")}`)
  }

  return rows.join("\n")
}
