"use client"

import { useEffect, useRef, useState } from "react"

// 미세한 스크롤 떨림에 매번 반응하지 않도록 최소 이동량을 둔다.
const SCROLL_THRESHOLD = 8

export function useHideOnScroll() {
  const [hidden, setHidden] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    lastScrollY.current = window.scrollY

    function handleScroll() {
      const currentScrollY = window.scrollY
      const delta = currentScrollY - lastScrollY.current

      if (currentScrollY <= 0) {
        setHidden(false)
        lastScrollY.current = currentScrollY
        return
      }
      if (Math.abs(delta) < SCROLL_THRESHOLD) return

      setHidden(delta > 0)
      lastScrollY.current = currentScrollY
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return hidden
}
