import * as React from "react"
import { cn } from "../ui/utils"

interface PageShellProps extends React.ComponentProps<"div"> {
  sidePanel?: React.ReactNode
}

function PageShell({ className, children, sidePanel, ...props }: PageShellProps) {
  return (
    <div className="min-h-screen w-full bg-background" {...props}>
      <div className="w-full min-[1200px]:flex min-[1200px]:justify-center">
        <div className="flex w-full justify-center min-[1200px]:w-1/2 min-[1200px]:justify-end">
          <div
            data-slot="page-shell"
            className={cn(
              "relative min-h-screen w-full min-w-[360px] max-w-[580px] bg-surface-page shadow-[var(--shadow-modal)]",
              className,
            )}
          >
            {children}
          </div>
        </div>
        {sidePanel && (
          <aside className="hidden min-[1200px]:relative min-[1200px]:block min-[1200px]:w-[35%]">
            <div className="fixed top-1/2 max-w-[280px] -translate-y-1/2 pl-12">
              {sidePanel}
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}

type PageContentProps = React.ComponentProps<"main">

function PageContent({ className, children, ...props }: PageContentProps) {
  return (
    <main
      data-slot="page-content"
      className={cn("pb-24 space-y-6", className)}
      {...props}
    >
      {children}
    </main>
  )
}

export { PageShell, PageContent }
export type { PageShellProps, PageContentProps }
