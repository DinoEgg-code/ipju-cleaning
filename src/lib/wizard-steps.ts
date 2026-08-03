import {
  BUILDING_AGE_NEW,
  BUILDING_AGE_OLD,
  BUILDING_AGE_RENOVATED,
  CONDITION_ISSUE_MOLD,
  CONDITION_ISSUE_PET,
  CONDITION_ISSUE_SMOKING,
  NEW_BUILDING_ISSUE_DUST,
  NEW_BUILDING_ISSUE_MIST,
  ONE_ROOM_TYPE_SPLIT,
  ONE_ROOM_TYPE_STUDIO,
  REMOVAL_PROTECTIVE_PAPER,
  REMOVAL_STICKER,
  REMOVAL_WASTE,
} from "./pricing"

const SERVICE_OPTIONS = ["입주청소", "이사청소"]
const SCHEDULE_OPTIONS = ["2주 내에 진행하고 싶어요", "협의 가능해요", "특정 일자를 원해요"]
const MOVE_TIMING_OPTIONS = ["이삿짐 반입 전 (완전 공실)", "이삿짐 반출 직후", "포장이사 진행과 같은 날"]
const BATHROOM_OPTIONS = ["1개", "2개", "3개 이상"]
const BALCONY_OPTIONS = ["발코니 없음", "1개", "2개", "3개 이상"]
const SPACE_OPTIONS = ["아파트", "빌라/연립", "오피스텔", "주택", "건물"]
const ELEVATOR_OPTIONS = ["있음", "없음"]
const BELONGINGS_OPTIONS = ["완전 공실", "일부 짐 있음", "짐 많음"]
const EXTERIOR_WINDOW_OPTIONS = ["필요해요", "괜찮아요"]
const BUILTIN_CLOSET_OPTIONS = ["예", "아니오"]

// pricing.ts의 상수를 그대로 재사용해 문자열 정합을 보장한다 (R4 재발 방지).
export const CONDITION_ISSUE_OPTIONS = [
  CONDITION_ISSUE_SMOKING,
  CONDITION_ISSUE_PET,
  CONDITION_ISSUE_MOLD,
]
export const NEW_BUILDING_ISSUE_OPTIONS = [NEW_BUILDING_ISSUE_DUST, NEW_BUILDING_ISSUE_MIST]
export const REMOVAL_ITEM_OPTIONS = [REMOVAL_STICKER, REMOVAL_PROTECTIVE_PAPER, REMOVAL_WASTE]
export const BUILDING_AGE_OPTIONS = [BUILDING_AGE_NEW, BUILDING_AGE_OLD, BUILDING_AGE_RENOVATED]
export const BALCONY_EXPANDED_OPTIONS = ["확장형", "비확장형"]
export const ONE_ROOM_TYPE_OPTIONS = [ONE_ROOM_TYPE_STUDIO, ONE_ROOM_TYPE_SPLIT]

export type StepKey =
  | "service"
  | "pyeong"
  | "schedule"
  | "moveTiming"
  | "bathroom"
  | "balcony"
  | "space"
  | "hasElevator"
  | "buildingAge"
  | "belongings"
  | "conditionIssues"
  | "removalItems"
  | "exteriorWindow"
  | "builtinCloset"
  | "address"
  | "contact"

export type Step =
  | {
      key:
        | "service"
        | "schedule"
        | "moveTiming"
        | "bathroom"
        | "balcony"
        | "space"
        | "hasElevator"
        | "buildingAge"
        | "belongings"
        | "exteriorWindow"
        | "builtinCloset"
      type: "select"
      question: string
      options: string[]
    }
  | { key: "pyeong"; type: "number"; question: string; suffix: string }
  | { key: "conditionIssues" | "removalItems"; type: "multi"; question: string; options: string[] }
  | { key: "address"; type: "address"; question: string }
  | { key: "contact"; type: "contact"; question: string }

export const STEP_SERVICE: Step = {
  key: "service",
  type: "select",
  question: "원하시는 청소 서비스를 선택해 주세요",
  options: SERVICE_OPTIONS,
}
export const STEP_PYEONG: Step = {
  key: "pyeong",
  type: "number",
  question: "공급 평형을 알려주세요",
  suffix: "평",
}
export const STEP_SCHEDULE: Step = {
  key: "schedule",
  type: "select",
  question: "희망 시공 일자를 선택해주세요",
  options: SCHEDULE_OPTIONS,
}
export const STEP_MOVE_TIMING: Step = {
  key: "moveTiming",
  type: "select",
  question: "이사 일정과 겹치나요?",
  options: MOVE_TIMING_OPTIONS,
}
export const STEP_BATHROOM: Step = {
  key: "bathroom",
  type: "select",
  question: "욕실 갯수를 알려주세요",
  options: BATHROOM_OPTIONS,
}
export const STEP_BALCONY: Step = {
  key: "balcony",
  type: "select",
  question: "발코니 갯수를 알려주세요",
  options: BALCONY_OPTIONS,
}
export const STEP_SPACE: Step = {
  key: "space",
  type: "select",
  question: "어떤 공간인가요?",
  options: SPACE_OPTIONS,
}
export const STEP_ELEVATOR: Step = {
  key: "hasElevator",
  type: "select",
  question: "엘리베이터가 있나요?",
  options: ELEVATOR_OPTIONS,
}
export const STEP_BUILDING_AGE: Step = {
  key: "buildingAge",
  type: "select",
  question: "현재 집 상태를 선택해주세요",
  options: BUILDING_AGE_OPTIONS,
}
export const STEP_BELONGINGS: Step = {
  key: "belongings",
  type: "select",
  question: "현재 짐이 있는 상태인가요?",
  options: BELONGINGS_OPTIONS,
}
// 신축·리모델링 후는 NEW_BUILDING_ISSUE_OPTIONS(분진/연무소독), 구축은 CONDITION_ISSUE_OPTIONS(오염)를
// 보여준다 — 실제 options/question은 answers.buildingAge에 따라 apply-form.tsx에서 동적으로 계산하고,
// 여기 선언된 값은 buildingAge 미선택 시의 기본값(구축 기준)이다.
export const STEP_CONDITION_ISSUES: Step = {
  key: "conditionIssues",
  type: "multi",
  question: "현장 상태를 알려주세요 (선택하지 않아도 진행할 수 있어요)",
  options: CONDITION_ISSUE_OPTIONS,
}
export const STEP_REMOVAL_ITEMS: Step = {
  key: "removalItems",
  type: "multi",
  question: "제거가 필요한 항목이 있나요? (선택하지 않아도 진행할 수 있어요)",
  options: REMOVAL_ITEM_OPTIONS,
}
export const STEP_EXTERIOR_WINDOW: Step = {
  key: "exteriorWindow",
  type: "select",
  question: "외부 창문(외창) 청소도 필요하신가요?",
  options: EXTERIOR_WINDOW_OPTIONS,
}
export const STEP_BUILTIN_CLOSET: Step = {
  key: "builtinCloset",
  type: "select",
  question: "붙박이장이나 드레스룸이 있나요?",
  options: BUILTIN_CLOSET_OPTIONS,
}
export const STEP_ADDRESS: Step = {
  key: "address",
  type: "address",
  question: "주소를 알려주세요",
}
export const STEP_CONTACT: Step = {
  key: "contact",
  type: "contact",
  question: "연락받으실 정보를 남겨주세요",
}

// 현재는 입주청소/이사청소만 지원(서비스별 분기 없음) — 준공청소/에어컨청소는 제거됨(2026-07-09).
// 원룸 형태(일반/분리형)·발코니 확장 여부·층수는 별도 스텝이 아니라 STEP_PYEONG/STEP_BALCONY/
// STEP_ELEVATOR 안의 인라인 후속 질문으로 처리한다(기존 "특정 일자" 서브 입력과 동일한 패턴,
// apply-form.tsx 참고).
export const STEPS_HOME: Step[] = [
  STEP_SERVICE,
  STEP_PYEONG,
  STEP_SCHEDULE,
  STEP_MOVE_TIMING,
  STEP_BATHROOM,
  STEP_BALCONY,
  STEP_SPACE,
  STEP_ELEVATOR,
  STEP_BUILDING_AGE,
  STEP_BELONGINGS,
  STEP_CONDITION_ISSUES,
  STEP_REMOVAL_ITEMS,
  STEP_EXTERIOR_WINDOW,
  STEP_BUILTIN_CLOSET,
  STEP_ADDRESS,
  STEP_CONTACT,
]
