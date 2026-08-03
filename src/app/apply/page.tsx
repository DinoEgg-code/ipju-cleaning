import { Suspense } from "react"
import { PageShell } from "@/components/patterns/page-shell"
import { ApplyForm } from "@/components/sections/apply-form"
import { DesktopSidePanel } from "@/components/sections/desktop-side-panel"

export default function ApplyPage() {
  return (
    <PageShell sidePanel={<DesktopSidePanel />}>
      <Suspense fallback={null}>
        <ApplyForm />
      </Suspense>
    </PageShell>
  )
}
