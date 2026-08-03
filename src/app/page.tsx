import { PageShell, PageContent } from "@/components/patterns/page-shell"
import { AppTopBar } from "@/components/sections/app-top-bar"
import { GuideCard } from "@/components/sections/guide-card"
import { ServiceGrid } from "@/components/sections/service-grid"
import { CostCalculatorBanner } from "@/components/sections/cost-calculator-banner"
import { ReviewsListCard } from "@/components/sections/reviews-list-card"
import { PricingGuideSection } from "@/components/sections/pricing-guide-section"
import { ServiceScopeSection } from "@/components/sections/service-scope-section"
import { BeforeAfterSection } from "@/components/sections/before-after-section"
import { ProcessSection } from "@/components/sections/process-section"
import { FaqSection } from "@/components/sections/faq-section"
import { SiteFooter } from "@/components/sections/site-footer"
import { FloatingActions } from "@/components/sections/floating-actions"
import { AppBottomNav } from "@/components/sections/app-bottom-nav"
import { DesktopSidePanel } from "@/components/sections/desktop-side-panel"

export default function Home() {
  return (
    <PageShell sidePanel={<DesktopSidePanel />}>
      <AppTopBar />
      <PageContent>
        <GuideCard />
        <ServiceGrid />
        <CostCalculatorBanner />
        <ReviewsListCard />
        <PricingGuideSection />
        <ServiceScopeSection />
        <BeforeAfterSection />
        <ProcessSection />
        <FaqSection />
      </PageContent>
      <SiteFooter />
      <FloatingActions />
      <AppBottomNav />
    </PageShell>
  )
}
