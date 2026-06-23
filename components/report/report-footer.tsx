import { ShieldCheck } from "lucide-react"
import type { WeeklyStatusReport } from "@/lib/report-data"

export function ReportFooter({ report }: { report: WeeklyStatusReport }) {
  return (
    <footer className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-card px-6 py-5 sm:flex-row sm:items-center">
      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-foreground">Boolean Data Systems Inc.</span>
          <span className="text-xs text-muted-foreground">
            {report.partnerLine} · {report.website}
          </span>
        </div>
      </div>
      <div className="flex flex-col text-xs text-muted-foreground sm:items-end">
        <span>Prepared by {report.preparedBy}</span>
        <span>Confidential · Weekly Status Report · {report.reportDate}</span>
      </div>
    </footer>
  )
}
