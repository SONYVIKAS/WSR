import { AlertTriangle, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { SectionCard } from "./section-card"
import type { RiskIssue, WeeklyStatusReport } from "@/lib/report-data"
import { Button } from "@/components/ui/button"

const impactStyles: Record<RiskIssue["impact"], string> = {
  Low: "bg-success/15 text-success border-success/30",
  Medium: "bg-warning/20 text-warning-foreground border-warning/40",
  High: "bg-destructive/15 text-destructive border-destructive/30",
}

interface RisksSectionProps {
  report: WeeklyStatusReport
  isEditing?: boolean
  onRisksChange?: (risks: RiskIssue[]) => void
}

export function RisksSection({
  report,
  isEditing = false,
  onRisksChange,
}: RisksSectionProps) {
  const handleAddRisk = () => {
    if (onRisksChange) {
      onRisksChange([
        ...report.risks,
        { description: "New risk", owner: "Owner", impact: "Medium" },
      ])
    }
  }

  const handleUpdateRisk = (index: number, risk: RiskIssue) => {
    if (onRisksChange) {
      const newRisks = [...report.risks]
      newRisks[index] = risk
      onRisksChange(newRisks)
    }
  }

  const handleDeleteRisk = (index: number) => {
    if (onRisksChange) {
      const newRisks = report.risks.filter((_, i) => i !== index)
      onRisksChange(newRisks)
    }
  }

  return (
    <SectionCard
      title="Risks & Issues"
      icon={AlertTriangle}
      badge={
        <span className="inline-flex items-center rounded-full bg-destructive/15 px-2.5 py-0.5 text-xs font-semibold text-destructive">
          {report.risks.length} open
        </span>
      }
    >
      {report.risks.length === 0 ? (
        <p className="text-sm text-muted-foreground">No open risks or issues.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {report.risks.map((risk, i) => (
            <li key={i} className="flex gap-3 rounded-lg border-l-4 border-destructive bg-destructive/5 p-4">
              {isEditing ? (
                <div className="flex-1 flex flex-col gap-3">
                  <div className="flex gap-2">
                    <textarea
                      value={risk.description}
                      onChange={(e) =>
                        handleUpdateRisk(i, { ...risk, description: e.target.value })
                      }
                      className="flex-1 text-sm p-2 border rounded-md resize-none bg-background text-foreground"
                      rows={2}
                    />
                    <Button
                      onClick={() => handleDeleteRisk(i)}
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={risk.owner}
                      onChange={(e) => handleUpdateRisk(i, { ...risk, owner: e.target.value })}
                      className="text-xs p-2 border rounded-md bg-background text-foreground"
                      placeholder="Owner"
                    />
                    <select
                      value={risk.impact}
                      onChange={(e) =>
                        handleUpdateRisk(i, {
                          ...risk,
                          impact: e.target.value as RiskIssue["impact"],
                        })
                      }
                      className="text-xs p-2 border rounded-md bg-background text-foreground"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                </div>
              ) : (
                <>
                  <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
                  <div className="flex flex-1 flex-col gap-2">
                    <p className="text-sm leading-relaxed text-foreground text-pretty">
                      {risk.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-muted-foreground">
                      <span>
                        <span className="font-semibold text-foreground">Owner:</span> {risk.owner}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase",
                          impactStyles[risk.impact],
                        )}
                      >
                        {risk.impact} impact
                      </span>
                    </div>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
      {isEditing && (
        <Button
          onClick={handleAddRisk}
          variant="outline"
          size="sm"
          className="mt-3 w-full"
        >
          + Add Risk
        </Button>
      )}
    </SectionCard>
  )
}
