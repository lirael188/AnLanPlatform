import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface PanelProps {
  title?: string
  className?: string
  bodyClassName?: string
  children: ReactNode
  /** optional element rendered at the right side of the title bar */
  extra?: ReactNode
}

/**
 * Reusable framed panel with a tech-styled title bar and corner accents.
 */
export function Panel({ title, className, bodyClassName, children, extra }: PanelProps) {
  return (
    <section className={cn("tech-panel relative rounded-md", className)}>
      {/* corner accents */}
      <span className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-tech-cyan/70" />
      <span className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-tech-cyan/70" />
      <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-tech-cyan/70" />
      <span className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-tech-cyan/70" />

      {title && (
        <header className="flex items-center justify-between gap-2 border-b border-panel-border/60 px-3 py-2">
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-wide text-foreground">
            <span className="inline-block h-3 w-1 rounded-full bg-tech-cyan tech-glow" />
            {title}
          </h2>
          {extra}
        </header>
      )}
      <div className={cn("p-3", bodyClassName)}>{children}</div>
    </section>
  )
}
