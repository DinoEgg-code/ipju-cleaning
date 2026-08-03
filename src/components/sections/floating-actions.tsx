"use client"

import { ArrowUp } from "lucide-react"

export function FloatingActions() {
  return (
    <div className="fixed bottom-24 right-4 z-40 flex flex-col items-center gap-3 min-[1200px]:right-[calc(42.5%+1rem)]">
      <button
        type="button"
        aria-label="맨 위로 이동"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex size-11 items-center justify-center rounded-full bg-card text-text-secondary shadow-[var(--shadow-elevated)] transition-shadow hover:shadow-[var(--shadow-card-hover)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <ArrowUp className="size-5" strokeWidth={2} />
      </button>
      {/* 카카오톡 브랜드 버튼은 인지성을 위해 실제 카카오 브랜드 색상(#FEE500)을 예외적으로 사용 */}
      <a
        href="#"
        aria-label="카카오톡 상담"
        className="flex size-11 items-center justify-center rounded-full bg-[#FEE500] text-[13px] font-bold text-[#3C1E1E] shadow-[var(--shadow-elevated)] transition-shadow hover:shadow-[var(--shadow-card-hover)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        TALK
      </a>
    </div>
  )
}
