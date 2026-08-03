import { Sofa, ShowerHead, UtensilsCrossed, DoorOpen } from "lucide-react"
import { SectionCard } from "@/components/patterns/section-card"

const SCOPES = [
  { icon: Sofa, label: "방·거실" },
  { icon: ShowerHead, label: "욕실" },
  { icon: UtensilsCrossed, label: "주방" },
  { icon: DoorOpen, label: "현관·베란다" },
]

export function ServiceScopeSection() {
  return (
    <section className="px-6">
      <div className="mx-auto max-w-3xl">
        <SectionCard title="청소 공간 범위">
          <div className="grid grid-cols-2 gap-3.5">
            {SCOPES.map((scope) => (
              <div
                key={scope.label}
                className="flex flex-col items-center gap-2 rounded-xl bg-surface-subtle p-4 text-center"
              >
                <scope.icon className="size-6 text-brand" strokeWidth={1.75} />
                <p className="text-[13px] font-medium text-text-primary break-keep">
                  {scope.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-text-tertiary break-keep">
            공간별로 구석구석 꼼꼼하게 청소해드려요. 세부 범위는 상담 시 현장 상태에 맞춰 함께
            확인합니다.
          </p>
        </SectionCard>
      </div>
    </section>
  )
}
