import { Package, Trash2 } from "lucide-react"
import { SectionCard } from "./section-card"
import type { WeeklyStatusReport } from "@/lib/report-data"
import { Button } from "@/components/ui/button"

interface DeliverablesSectionProps {
  report: WeeklyStatusReport
  isEditing?: boolean
  onDeliverablesChange?: (deliverables: string[]) => void
}

export function DeliverablesSection({
  report,
  isEditing = false,
  onDeliverablesChange,
}: DeliverablesSectionProps) {
  const handleAddDeliverable = () => {
    if (onDeliverablesChange) {
      onDeliverablesChange([...report.deliverables, "New deliverable"])
    }
  }

  const handleUpdateDeliverable = (index: number, value: string) => {
    if (onDeliverablesChange) {
      const newDeliverables = [...report.deliverables]
      newDeliverables[index] = value
      onDeliverablesChange(newDeliverables)
    }
  }

  const handleDeleteDeliverable = (index: number) => {
    if (onDeliverablesChange) {
      const newDeliverables = report.deliverables.filter((_, i) => i !== index)
      onDeliverablesChange(newDeliverables)
    }
  }

  return (
    <SectionCard title="Deliverables" icon={Package}>
      {report.deliverables.length === 0 && !isEditing ? (
        <p className="text-sm text-muted-foreground">No completed deliverables this period.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {report.deliverables.map((d, i) => (
            <li key={i} className="flex gap-2 text-sm text-foreground">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-success" aria-hidden="true" />
              {isEditing ? (
                <div className="flex flex-1 gap-2 items-start">
                  <input
                    type="text"
                    value={d}
                    onChange={(e) => handleUpdateDeliverable(i, e.target.value)}
                    className="flex-1 text-sm p-2 border rounded-md bg-background text-foreground"
                  />
                  <Button
                    onClick={() => handleDeleteDeliverable(i)}
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              ) : (
                <span className="text-pretty">{d}</span>
              )}
            </li>
          ))}
        </ul>
      )}
      {isEditing && (
        <Button
          onClick={handleAddDeliverable}
          variant="outline"
          size="sm"
          className="mt-3 w-full"
        >
          + Add Deliverable
        </Button>
      )}
    </SectionCard>
  )
}
