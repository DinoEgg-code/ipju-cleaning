"use client"

import { useRouter } from "next/navigation"
import { Home, ClipboardEdit, Star, Phone } from "lucide-react"
import { BottomNav } from "@/components/patterns/bottom-nav"

const PHONE_NUMBER = "010-1234-5678"
const PHONE_HREF = `tel:${PHONE_NUMBER.replace(/-/g, "")}`

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

export function AppBottomNav() {
  const router = useRouter()

  return (
    <BottomNav
      activeIndex={0}
      items={[
        { name: "홈", icon: Home, onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
        { name: "견적문의", icon: ClipboardEdit, onClick: () => router.push("/apply") },
        { name: "후기", icon: Star, onClick: () => scrollToId("reviews") },
        { name: "상담", icon: Phone, onClick: () => (window.location.href = PHONE_HREF) },
      ]}
    />
  )
}
