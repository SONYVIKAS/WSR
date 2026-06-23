import { CheckCircle2, CircleDashed, Flag, Trash2 } from "lucide-react"
import { SectionCard } from "./section-card"
import { ItemStatusBadge } from "./status-badge"
import type { Milestone, WeeklyStatusReport } from "@/lib/report-data"
import { Button } from "@/components/ui/button"

function MilestoneRow({
  milestone,
  last,
  isEditing,
  onUpdate,
  onDelete,
}: {
  milestone: Milestone
  last: boolean
  isEditing?: boolean
  onUpdate?: (milestone: Milestone) => void
  onDelete?: () => void
}) {
  const isDone = milestone.status === "DONE"
  
  if (isEditing) {
    return (
      <li className="flex gap-3 pb-5 last:pb-0 bg-secondary/20 p-4 rounded-lg">
        <div className="flex-1 flex flex-col gap-2">
          <select
            value={milestone.status}
            onChange={(e) =>
              onUpdate?.({
                ...milestone,
                status: e.target.value as Milestone["status"],
              })
            }
            className="text-sm p-2 border rounded-md bg-background text-foreground"
          >
            <option value="DONE">Done</option>
            <option value="IN PROGRESS">In Progress</option>
            <option value="PENDING">Pending</option>
            <option value="BLOCKED">Blocked</option>
          </select>
          <input
            type="text"
            value={milestone.title}
            onChange={(e) => onUpdate?.({ ...milestone, title: e.target.value })}
            className="text-sm p-2 border rounded-md bg-background text-foreground"
            placeholder="Milestone title"
          />
          <input
            type="date"
            value={milestone.date}
            onChange={(e) => onUpdate?.({ ...milestone, date: e.target.value })}
            className="text-sm p-2 border rounded-md bg-background text-foreground"
          />
        </div>
        <Button
          onClick={onDelete}
          variant="ghost"
          size="sm"
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="size-4" />
        </Button>
      </li>
    )
  }

  return (
    <li className="relative flex gap-3 pb-5 last:pb-0">
      {!last && <span className="absolute left-[11px] top-6 bottom-0 w-px bg-border" aria-hidden="true" />}
      <span className="relative z-10 mt-0.5 shrink-0">
        {isDone ? (
          <CheckCircle2 className="size-6 text-success" aria-hidden="true" />
        ) : (
          <CircleDashed className="size-6 text-info" aria-hidden="true" />
        )}
      </span>
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <ItemStatusBadge status={milestone.status} />
          <span className="text-xs text-muted-foreground">{milestone.date}</span>
        </div>
        <p className="text-sm leading-relaxed text-foreground text-pretty">{milestone.title}</p>
      </div>
    </li>
  )
}

interface MilestonesSectionProps {
  report: WeeklyStatusReport
  isEditing?: boolean
  onMilestonesChange?: (milestones: Milestone[]) => void
}

export function MilestonesSection({
  report,
  isEditing = false,
  onMilestonesChange,
}: MilestonesSectionProps) {
  const handleAddMilestone = () => {
    if (onMilestonesChange) {
      onMilestonesChange([
        ...report.milestones,
        { title: "New milestone", date: new Date().toISOString().split("T")[0], status: "PENDING" },
      ])
    }
  }

  const handleUpdateMilestone = (index: number, milestone: Milestone) => {
    if (onMilestonesChange) {
      const newMilestones = [...report.milestones]
      newMilestones[index] = milestone
      onMilestonesChange(newMilestones)
    }
  }

  const handleDeleteMilestone = (index: number) => {
    if (onMilestonesChange) {
      const newMilestones = report.milestones.filter((_, i) => i !== index)
      onMilestonesChange(newMilestones)
    }
  }

  return (
    <SectionCard title="Milestones" icon={Flag}>
      <ol className="flex flex-col">
        {report.milestones.map((m, i) => (
          <MilestoneRow
            key={i}
            milestone={m}
            last={i === report.milestones.length - 1}
            isEditing={isEditing}
            onUpdate={(milestone) => handleUpdateMilestone(i, milestone)}
            onDelete={() => handleDeleteMilestone(i)}
          />
        ))}
      </ol>
      {isEditing && (
        <Button
          onClick={handleAddMilestone}
          variant="outline"
          size="sm"
          className="mt-3 w-full"
        >
          + Add Milestone
        </Button>
      )}
    </SectionCard>
  )
}
