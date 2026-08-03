import { Star } from "lucide-react"
import { SectionCard } from "@/components/patterns/section-card"

// 실제 고객 후기가 쌓이기 전까지는 가짜 후기를 노출하지 않는다 (소비자 기만 방지 —
// before-after-section.tsx의 실제 시공사진 placeholder 정책과 동일한 원칙).
export function ReviewsListCard() {
  return (
    <section id="reviews" className="scroll-mt-20 px-6">
      <div className="mx-auto max-w-3xl">
        <SectionCard title="실제 후기">
          <div className="flex flex-col items-center gap-2 rounded-xl bg-surface-subtle p-6 text-center">
            <Star className="size-5 text-text-tertiary" strokeWidth={1.5} />
            <p className="text-[13px] leading-relaxed text-text-tertiary break-keep">
              아직 후기가 없어요.
              <br />
              첫 고객님의 후기를 이 자리에 정직하게 채워나갈게요.
            </p>
          </div>
        </SectionCard>
      </div>
    </section>
  )
}
