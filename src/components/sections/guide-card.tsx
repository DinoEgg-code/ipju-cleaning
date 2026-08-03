import Image from "next/image"
import { ChevronRight } from "lucide-react"

export function GuideCard() {
  return (
    <section className="px-6">
      <a
        href="#process"
        className="flex min-h-11 items-center justify-between rounded-xl bg-card p-5 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]"
      >
        <div className="flex items-center gap-3.5">
          <Image
            src="/icons/icon-guide.png"
            alt=""
            width={36}
            height={36}
            className="size-9 shrink-0 object-contain"
          />
          <div>
            <p className="text-[14px] font-bold text-text-primary">
              헬로클린 이용 가이드
            </p>
            <p className="text-[12px] text-text-secondary">
              처음이라면 진행 순서를 확인해보세요
            </p>
          </div>
        </div>
        <ChevronRight className="size-4 text-text-tertiary" strokeWidth={2} />
      </a>
    </section>
  )
}
