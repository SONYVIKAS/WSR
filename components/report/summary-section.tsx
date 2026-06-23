import { FileText } from "lucide-react"
import { SectionCard } from "./section-card"
import type { WeeklyStatusReport } from "@/lib/report-data"

interface SummarySectionProps {
  report: WeeklyStatusReport
  isEditing?: boolean
  onSummaryChange?: (summary: string) => void
}

export function SummarySection({
  report,
  isEditing = false,
  onSummaryChange,
}: SummarySectionProps) {
  return (
    <SectionCard title="Project Summary" icon={FileText}>
      {isEditing ? (
        <textarea
          value={report.summary}
          onChange={(e) => onSummaryChange?.(e.target.value)}
          className="w-full text-sm p-2 border rounded-md resize-none bg-background text-foreground"
          rows={4}
        />
      ) : (
        <p className="text-sm leading-relaxed text-foreground text-pretty">{report.summary}</p>
      )}
    </SectionCard>
  )
}
