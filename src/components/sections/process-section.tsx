import { PhoneCall, ClipboardList, SprayCan, CheckCircle2 } from "lucide-react"
import { SectionCard } from "@/components/patterns/section-card"

const STEPS = [
  { icon: PhoneCall, title: "상담 문의", description: "전화 또는 카톡으로 평수와 원하는 일정을 알려주세요." },
  { icon: ClipboardList, title: "방문 견적", description: "현장 상황을 직접 확인하고 정확한 견적을 안내드립니다." },
  { icon: SprayCan, title: "시공 진행", description: "사장이 직접 방문해 처음부터 끝까지 책임지고 청소합니다." },
  { icon: CheckCircle2, title: "최종 검수", description: "구석구석 함께 확인하고 만족스러울 때까지 마무리합니다." },
]

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-20 px-6">
      <div className="mx-auto max-w-3xl">
        <SectionCard title="진행 순서">
          <div className="divide-y divide-border">
            {STEPS.map((step, index) => (
              <div key={step.title} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-brand/10">
                  <step.icon className="size-4 text-brand" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-text-primary">
                    {index + 1}. {step.title}
                  </p>
                  <p className="mt-1 text-[13px] leading-normal text-text-secondary break-keep">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </section>
  )
}
