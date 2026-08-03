import { SectionCard } from "@/components/patterns/section-card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQS = [
  { q: "입주청소는 며칠 전에 예약해야 하나요?", a: "이사 일정이 정해지면 최소 3~5일 전에 연락 주시는 것을 추천드립니다. 급한 일정도 상담을 통해 최대한 맞춰드립니다." },
  { q: "청소 시간은 얼마나 걸리나요?", a: "평수와 오염도에 따라 다르지만, 평균적으로 20평대 기준 4~6시간 정도 소요됩니다." },
  { q: "세제나 도구는 직접 준비해야 하나요?", a: "아니요, 청소에 필요한 장비와 친환경 세제는 모두 헬로클린에서 준비해 방문합니다." },
  { q: "정확한 견적은 어떻게 받을 수 있나요?", a: "홈 화면의 견적 마법사에서 몇 가지 질문에 답해주시면, 현장 상태를 반영한 예상 견적을 그 자리에서 바로 확인할 수 있어요. 방문 후 추가되는 금액은 없습니다." },
  { q: "결제는 어떻게 하나요?", a: "시공을 마친 후 확인하시고 계좌이체로 진행하시면 됩니다. 마법사에서 안내받은 금액 외에 추가되는 비용은 없어요." },
]

export function FaqSection() {
  return (
    <section className="px-6">
      <div className="mx-auto max-w-3xl">
        <SectionCard title="자주 묻는 질문">
          <Accordion type="single" collapsible>
            {FAQS.map((faq, index) => (
              <AccordionItem key={faq.q} value={`item-${index}`}>
                <AccordionTrigger className="text-[14px] font-bold text-text-primary break-keep">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[13px] leading-relaxed text-text-secondary break-keep">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SectionCard>
      </div>
    </section>
  )
}
