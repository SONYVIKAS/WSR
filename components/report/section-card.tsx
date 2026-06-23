import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

export function SectionCard({
  title,
  icon: Icon,
  badge,
  children,
}: {
  title: string
  icon: LucideIcon
  badge?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="rounded-xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <Icon className="size-4 text-primary" aria-hidden="true" />
          <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">{title}</h2>
        </div>
        {badge}
      </div>
      <div className="px-5 py-4">{children}</div>
    </section>
  )
}
