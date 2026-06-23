import { Activity } from "lucide-react"
import { SectionCard } from "./section-card"
import type { WeeklyStatusReport } from "@/lib/report-data"

interface ProgressSectionProps {
  report: WeeklyStatusReport
  isEditing?: boolean
  onReportChange?: (report: WeeklyStatusReport) => void
}

export function ProgressSection({
  report,
  isEditing = false,
  onReportChange,
}: ProgressSectionProps) {
  const phasePct = Math.round((report.currentWeek / report.totalWeeks) * 100)

  const handleChange = (field: keyof WeeklyStatusReport, value: string | number) => {
    if (onReportChange) {
      onReportChange({ ...report, [field]: value })
    }
  }

  return (
    <SectionCard title="Phase Progress" icon={Activity}>
      <div className="flex flex-col gap-5">
        {isEditing ? (
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs text-muted-foreground">Current Week</label>
              <input
                type="number"
                value={String(report.currentWeek)}
                onChange={(e) => handleChange("currentWeek", parseInt(e.target.value) || 0)}
                className="text-sm p-2 border rounded-md bg-background text-foreground"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs text-muted-foreground">Total Weeks</label>
              <input
                type="number"
                value={String(report.totalWeeks)}
                onChange={(e) => handleChange("totalWeeks", parseInt(e.target.value) || 0)}
                className="text-sm p-2 border rounded-md bg-background text-foreground"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs text-muted-foreground">% Complete</label>
              <input
                type="number"
                value={String(report.percentComplete)}
                onChange={(e) => handleChange("percentComplete", parseInt(e.target.value) || 0)}
                min="0"
                max="100"
                className="text-sm p-2 border rounded-md bg-background text-foreground"
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-2xl font-bold text-foreground">
                {report.currentWeek}
                <span className="text-base font-medium text-muted-foreground">/{report.totalWeeks}</span>
              </span>
              <span className="text-xs text-muted-foreground">Weeks</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-2xl font-bold text-foreground">{report.percentComplete}%</span>
              <span className="text-xs text-muted-foreground">Complete</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-2xl font-bold text-foreground">{report.weeksRemaining}</span>
              <span className="text-xs text-muted-foreground">Weeks left</span>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-muted-foreground">Overall completion</span>
            <span className="font-semibold text-foreground">{report.percentComplete}%</span>
          </div>
          <div
            className="h-2.5 w-full overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-valuenow={report.percentComplete}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="h-full rounded-full bg-primary" style={{ width: `${report.percentComplete}%` }} />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-muted-foreground">Timeline</span>
            <span className="font-semibold text-foreground">{report.timelineLabel}</span>
          </div>
          <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-info/70" style={{ width: `${phasePct}%` }} />
            <span
              className="absolute top-1/2 size-3 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 border-card bg-foreground"
              style={{ left: `${phasePct}%` }}
              aria-hidden="true"
            />
          </div>
          <div className="flex justify-between text-[11px] text-muted-foreground">
            <span>{report.startDate}</span>
            <span>{report.endDate}</span>
          </div>
        </div>
      </div>
    </SectionCard>
  )
}
