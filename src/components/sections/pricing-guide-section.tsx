import Link from "next/link"
import { SectionCard } from "@/components/patterns/section-card"
import { Button } from "@/components/ui/button"
import { calculateQuote } from "@/lib/pricing"

// 실제 pricing.ts 엔진으로 계산해 노출한다 — 가격 정책이 바뀌어도 이 표가 따로 어긋나지 않도록
// 하드코딩된 숫자를 쓰지 않는다.
const SAMPLE_PYEONGS = [10, 15, 20, 24, 30, 34]

export function PricingGuideSection() {
  const rows = SAMPLE_PYEONGS.map((pyeong) => ({
    pyeong,
    price: calculateQuote({ service: "입주청소", pyeong }).total,
  }))

  return (
    <section className="px-6">
      <div className="mx-auto max-w-3xl">
        <SectionCard title="평수별 예상 비용">
          <div className="divide-y divide-border">
            {rows.map((row) => (
              <div
                key={row.pyeong}
                className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
              >
                <p className="text-[14px] font-medium text-text-primary">{row.pyeong}평</p>
                <p className="text-[14px] font-bold text-text-primary">
                  {row.price.toLocaleString("ko-KR")}원~
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-text-tertiary break-keep">
            기본 청소비 기준이며, 현장 상태(욕실·발코니·층수 등)에 따라 달라질 수 있어요. 정확한
            금액은 견적 마법사에서 바로 확인하세요.
          </p>
          <Button asChild size="lg" className="mt-4 w-full">
            <Link href="/apply">내 평수 견적 바로 보기</Link>
          </Button>
        </SectionCard>
      </div>
    </section>
  )
}
