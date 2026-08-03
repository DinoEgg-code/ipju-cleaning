import Image from "next/image"
import { Phone, Sparkles } from "lucide-react"

const PHONE_NUMBER = "010-1234-5678"
const PHONE_HREF = `tel:${PHONE_NUMBER.replace(/-/g, "")}`

export function DesktopSidePanel() {
  return (
    <div className="text-left">
      <div className="mb-6 flex items-center gap-2">
        <div className="flex size-8 items-center justify-center rounded-lg bg-brand/10">
          <Sparkles className="size-4 text-brand" strokeWidth={2.5} />
        </div>
        <span className="text-[18px] font-bold text-brand tracking-[-0.01em]">
          헬로클린
        </span>
      </div>
      <div className="overflow-hidden rounded-xl shadow-[var(--shadow-elevated)]">
        <Image
          src="/images/hero-illustration.png"
          alt=""
          width={1672}
          height={941}
          className="h-40 w-full object-cover"
        />
      </div>
      <p className="mt-6 text-[16px] font-bold leading-snug text-text-primary">
        사장이 직접 청소합니다
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-text-secondary">
        중개 없이 헬로클린이 직접 방문해
        <br />
        처음부터 끝까지 책임지는 입주청소.
      </p>
      <a
        href={PHONE_HREF}
        className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-4 text-[14px] font-bold text-white"
      >
        <Phone className="size-4" strokeWidth={2} />
        {PHONE_NUMBER}
      </a>
    </div>
  )
}
