import { ShieldCheck } from "lucide-react"
import { ProjectStatusBadge } from "./status-badge"
import type { WeeklyStatusReport, ProjectStatus } from "@/lib/report-data"

function MetaCell({ label, value, isEditing, onChange }: { label: string; value: string; isEditing?: boolean; onChange?: (value: string) => void }) {
  if (isEditing) {
    return (
      <div className="flex flex-col gap-1">
        <label className="text-[10px] font-semibold uppercase tracking-widest text-primary-foreground/60">
          {label}
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className="bg-primary-foreground/10 text-sm font-medium text-primary-foreground rounded px-2 py-1 border border-primary-foreground/30 focus:outline-none focus:border-primary-foreground/50"
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-1">
      <span className="text-[10px] font-semibold uppercase tracking-widest text-primary-foreground/60">{label}</span>
      <span className="text-sm font-medium text-primary-foreground">{value}</span>
    </div>
  )
}

interface ReportHeaderProps {
  report: WeeklyStatusReport
  isEditing?: boolean
  onReportChange?: (report: WeeklyStatusReport) => void
}

export function ReportHeader({ report, isEditing = false, onReportChange }: ReportHeaderProps) {
  const handleFieldChange = (field: keyof WeeklyStatusReport, value: string) => {
    if (onReportChange) {
      onReportChange({ ...report, [field]: value })
    }
  }

  const handleStatusChange = (status: ProjectStatus) => {
    if (onReportChange) {
      onReportChange({ ...report, status })
    }
  }

  return (
    <header className="rounded-xl bg-primary px-6 py-6 text-primary-foreground shadow-sm md:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
            <ShieldCheck className="size-6" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
              Weekly Status Report
            </span>
            {isEditing ? (
              <>
                <input
                  type="text"
                  value={report.projectTitle}
                  onChange={(e) => handleFieldChange("projectTitle", e.target.value)}
                  className="text-2xl font-bold bg-primary-foreground/10 text-primary-foreground rounded px-2 py-1 border border-primary-foreground/30 focus:outline-none focus:border-primary-foreground/50"
                />
                <input
                  type="text"
                  value={report.projectSubtitle}
                  onChange={(e) => handleFieldChange("projectSubtitle", e.target.value)}
                  className="text-sm bg-primary-foreground/10 text-primary-foreground/80 rounded px-2 py-1 border border-primary-foreground/30 focus:outline-none focus:border-primary-foreground/50"
                />
              </>
            ) : (
              <>
                <h1 className="text-2xl font-bold leading-tight text-balance">{report.projectTitle}</h1>
                <p className="text-sm text-primary-foreground/80 text-pretty">{report.projectSubtitle}</p>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center">
          {/* Note: Save the image you uploaded as 'logo.png' in the 'public' folder of your project */}
          <img src="/logo.png" alt="Company Logo" className="h-25 object-contain" />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-primary-foreground/15 pt-5 sm:grid-cols-3 lg:grid-cols-7 ">
        <MetaCell
          label="Client"
          value={report.client}
          isEditing={isEditing}
          onChange={(value) => handleFieldChange("client", value)}
        />
        <MetaCell
          label="Code"
          value={report.code}
          isEditing={isEditing}
          onChange={(value) => handleFieldChange("code", value)}
        />
        <MetaCell
          label="Phase"
          value={report.phase}
          isEditing={isEditing}
          onChange={(value) => handleFieldChange("phase", value)}
        />
        <MetaCell
          label="Start"
          value={report.startDate}
          isEditing={isEditing}
          onChange={(value) => handleFieldChange("startDate", value)}
        />
        <MetaCell
          label="End"
          value={report.endDate}
          isEditing={isEditing}
          onChange={(value) => handleFieldChange("endDate", value)}
        />
        <MetaCell
          label="CSM"
          value={report.csm}
          isEditing={isEditing}
          onChange={(value) => handleFieldChange("csm", value)}
        />
        <div className="flex flex-col gap-1 items-start justify-center">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-primary-foreground/60">Status</span>
          {isEditing ? (
            <select
              value={report.status}
              onChange={(e) => handleStatusChange(e.target.value as ProjectStatus)}
              className="bg-primary-foreground/10 w-full text-sm font-medium text-primary-foreground rounded px-2 py-1 border border-primary-foreground/30 focus:outline-none focus:border-primary-foreground/50"
            >
              <option className="bg-slate-800 text-white" value="ON TRACK">On Track</option>
              <option className="bg-slate-800 text-white" value="AT RISK">At Risk</option>
              <option className="bg-slate-800 text-white" value="OFF TRACK">Off Track</option>
              <option className="bg-slate-800 text-white" value="ON HOLD">On Hold</option>
              <option className="bg-slate-800 text-white" value="COMPLETED">Completed</option>
            </select>
          ) : (
            <ProjectStatusBadge status={report.status} />
          )}
        </div>
      </div>
    </header>
  )
}
