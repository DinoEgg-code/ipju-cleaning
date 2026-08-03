// 수동 스모크 테스트 — package.json에 테스트 러너가 설정되어 있지 않아 임시로 남겨둔 node 스크립트.
// 실행: node src/lib/pricing.test-manual.mjs
import { calculateQuote, formatQuoteSummary } from "./pricing.ts"

let pass = 0
let fail = 0

function check(name, actual, expected) {
  const ok = actual === expected
  console.log(`${ok ? "PASS" : "FAIL"} ${name} — expected ${expected}, got ${actual}`)
  if (ok) pass++
  else fail++
}

// (a) 입주 원룸(일반) 5평 → 150,000 (단일 base 라인)
{
  const result = calculateQuote({ service: "입주청소", pyeong: "5", oneRoomType: "일반 원룸" })
  check("(a) 일반 원룸 5평 total", result.total, 150_000)
  check("(a) 일반 원룸 5평 line count", result.lines.length, 1)
  check("(a) 일반 원룸 5평 base label", result.lines[0].label, "기본 청소비 (원룸 최소요금)")
}

// (a2) 분리형 원룸 10평 → 180,000
{
  const result = calculateQuote({ service: "입주청소", pyeong: "10", oneRoomType: "분리형 원룸" })
  check("(a2) 분리형 원룸 10평 total", result.total, 180_000)
  check("(a2) 분리형 원룸 10평 base label", result.lines[0].label, "기본 청소비 (분리형 원룸 최소요금)")
}

// (a3) 11평(원룸 구간 초과)은 평당 계산으로 전환 → 154,000, oneRoomType이 설정되어 있어도 무시됨
{
  const result = calculateQuote({ service: "입주청소", pyeong: "11", oneRoomType: "분리형 원룸" })
  check("(a3) 11평 total (oneRoomType 무관 확인)", result.total, 11 * 14_000)
}

// (b) 입주 34평, 욕실=3개, 공간=빌라/연립 → 34*14,000 + 20,000(욕실) + 15,000(빌라) = 511,000
{
  const result = calculateQuote({
    service: "입주청소",
    pyeong: "34",
    bathroom: "3개",
    space: "빌라/연립",
  })
  check("(b) 입주 34평 욕실3 빌라 total", result.total, 511_000)
}

// (b2) 34평, 공간=주택 → 34*14,000 + 25,000(주택/건물) = 501,000
{
  const result = calculateQuote({ service: "입주청소", pyeong: "34", space: "주택" })
  check("(b2) 34평 주택 total", result.total, 501_000)
}

// (c) 이사청소도 입주청소와 동일 공식 → 476,000 (34평, 추가금 없음)
{
  const result = calculateQuote({ service: "이사청소", pyeong: "34" })
  check("(c) 이사 34평 total", result.total, 476_000)
}

// (g) 욕실 경계값: 2개 → 미적용, 3개 → 적용(+20,000)
{
  const below = calculateQuote({ service: "입주청소", pyeong: "20", bathroom: "2개" })
  const at = calculateQuote({ service: "입주청소", pyeong: "20", bathroom: "3개" })
  check("(g) 욕실 2개 surcharge 없음", below.total, 20 * 14_000)
  check("(g) 욕실 3개 surcharge 있음", at.total, 20 * 14_000 + 20_000)
}

// (h) 발코니 확장형 → +40,000
{
  const result = calculateQuote({ service: "입주청소", pyeong: "20", balcony: "1개", balconyExpanded: "확장형" })
  check("(h) 발코니 확장형 total", result.total, 20 * 14_000 + 40_000)
}

// (j) 엘리베이터 없음 + 5층 → 3층 초과분(3,4,5=3개층) × 10,000 = 30,000
{
  const result = calculateQuote({ service: "입주청소", pyeong: "20", hasElevator: "없음", floor: "5" })
  check("(j) 엘리베이터 없음 5층 total", result.total, 20 * 14_000 + 30_000)
}

// (l) 구축 현장 상태 다중 선택(흡연+반려동물+곰팡이) 전부 가산 → 20,000+30,000+30,000=80,000
{
  const result = calculateQuote({
    service: "입주청소",
    pyeong: "20",
    buildingAge: "구축 (이전 거주 있음)",
    conditionIssues: ["흡연 흔적 있음", "반려동물 흔적 있음", "곰팡이·물때 심함"],
  })
  check("(l) 현장상태 3종 total", result.total, 20 * 14_000 + 80_000)
}

// (n) 신축 옵션(분진제거 평당3,000 + 연무소독 flat 40,000) — 20평 → 20*3,000 + 40,000 = 100,000
{
  const result = calculateQuote({
    service: "입주청소",
    pyeong: "20",
    buildingAge: "신축 (첫 입주)",
    conditionIssues: ["분진 제거 (+평당 3,000원)", "연무소독/새집증후군 케어 (+40,000원)"],
  })
  check("(n) 신축 분진+연무소독 total", result.total, 20 * 14_000 + 20 * 3_000 + 40_000)
}

// (m) 외창 + 붙박이장 → +100,000+30,000
{
  const result = calculateQuote({
    service: "입주청소",
    pyeong: "20",
    exteriorWindow: "필요해요",
    builtinCloset: "예",
  })
  check("(m) 외창+붙박이장 total", result.total, 20 * 14_000 + 130_000)
}

// (o) 회귀 테스트: buildingAge가 구축인데 stale 신축 옵션(분진/연무소독)이 conditionIssues에
// 남아있어도 요금에 반영되면 안 된다 (code-reviewer HIGH 발견 사항 방어).
{
  const result = calculateQuote({
    service: "입주청소",
    pyeong: "20",
    buildingAge: "구축 (이전 거주 있음)",
    conditionIssues: ["분진 제거 (+평당 3,000원)", "연무소독/새집증후군 케어 (+40,000원)"],
  })
  check("(o) 구축 + stale 신축옵션 무시", result.total, 20 * 14_000)
}

// (p) 회귀 테스트: balcony가 "발코니 없음"인데 stale balconyExpanded="확장형"이 남아있어도
// 요금에 반영되면 안 된다 (code-reviewer MEDIUM 발견 사항 방어).
{
  const result = calculateQuote({
    service: "입주청소",
    pyeong: "20",
    balcony: "발코니 없음",
    balconyExpanded: "확장형",
  })
  check("(p) 발코니 없음 + stale 확장형 무시", result.total, 20 * 14_000)
}

// (q) 짐 여부: 일부 짐 있음 +15,000 / 짐 많음 +40,000
{
  const some = calculateQuote({ service: "입주청소", pyeong: "20", belongings: "일부 짐 있음" })
  const many = calculateQuote({ service: "입주청소", pyeong: "20", belongings: "짐 많음" })
  check("(q) 일부 짐 있음 total", some.total, 20 * 14_000 + 15_000)
  check("(q) 짐 많음 total", many.total, 20 * 14_000 + 40_000)
}

// (r) 포장이사 당일 진행 → +20,000, 다른 이사 일정 옵션은 추가금 없음
{
  const sameDay = calculateQuote({ service: "입주청소", pyeong: "20", moveTiming: "포장이사 진행과 같은 날" })
  const before = calculateQuote({ service: "입주청소", pyeong: "20", moveTiming: "이삿짐 반입 전 (완전 공실)" })
  check("(r) 포장이사 당일 total", sameDay.total, 20 * 14_000 + 20_000)
  check("(r) 이삿짐 반입 전 total (추가금 없음)", before.total, 20 * 14_000)
}

// (s) 제거작업 다중 선택(스티커+보양지+폐기물) 전부 가산 → 30,000+20,000+30,000=80,000
{
  const result = calculateQuote({
    service: "입주청소",
    pyeong: "20",
    removalItems: ["스티커/시트지 제거 (+30,000원)", "보양지 제거 (+20,000원)", "폐기물 처리, 소량 기준 (+30,000원)"],
  })
  check("(s) 제거작업 3종 total", result.total, 20 * 14_000 + 80_000)
}

// 추가 안전장치: formatQuoteSummary에 결제/예약 관련 문구가 섞이지 않는지 확인
{
  const input = {
    service: "입주청소",
    pyeong: "34",
    bathroom: "3개",
    space: "빌라/연립",
    address: "서울시 강남구",
    name: "홍길동",
    phone: "010-1234-5678",
    schedule: "협의 가능해요",
  }
  const result = calculateQuote(input)
  const summary = formatQuoteSummary(input, result)
  const forbidden = ["예약금", "결제", "예약확정", "보증금"]
  const found = forbidden.filter((word) => summary.includes(word))
  check("금지 문구 미포함", found.length, 0)
}

console.log(`\n${pass} passed, ${fail} failed`)
if (fail > 0) process.exit(1)
