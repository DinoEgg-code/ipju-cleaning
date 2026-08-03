"use client"

import { Sparkles } from "lucide-react"
import { cn } from "@/components/ui/utils"
import { useHideOnScroll } from "@/hooks/use-hide-on-scroll"

export function AppTopBar() {
  const hidden = useHideOnScroll()

  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex h-[60px] items-center bg-surface-page px-5 transition-transform duration-300",
        hidden ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <div className="flex items-center gap-2">
        <div className="flex size-7 items-center justify-center rounded-lg bg-brand/10">
          <Sparkles className="size-4 text-brand" strokeWidth={2.5} />
        </div>
        <span className="text-[16px] font-bold text-brand tracking-[-0.01em]">
          헬로클린
        </span>
      </div>
    </header>
  )
}
