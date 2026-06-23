import { cn } from "@/lib/utils"
import type { ItemStatus, ProjectStatus } from "@/lib/report-data"

const projectStatusStyles: Record<ProjectStatus, string> = {
  "ON TRACK": "bg-success text-success-foreground",
  "AT RISK": "bg-warning text-warning-foreground",
  "ON HOLD": "bg-muted text-muted-foreground",
  "OFF TRACK": "bg-destructive text-white",
  COMPLETED: "bg-info text-info-foreground",
}

const itemStatusStyles: Record<ItemStatus, string> = {
  DONE: "bg-success/15 text-success border-success/30",
  "IN PROGRESS": "bg-info/15 text-info border-info/30",
  PENDING: "bg-warning/20 text-warning-foreground border-warning/40",
  BLOCKED: "bg-destructive/15 text-destructive border-destructive/30",
}

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide",
        projectStatusStyles[status],
      )}
    >
      {status}
    </span>
  )
}

export function ItemStatusBadge({ status }: { status: ItemStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        itemStatusStyles[status],
      )}
    >
      {status}
    </span>
  )
}
