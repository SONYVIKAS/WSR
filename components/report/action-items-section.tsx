import { ListTodo, Trash2 } from "lucide-react"
import { SectionCard } from "./section-card"
import { ItemStatusBadge } from "./status-badge"
import type { ActionItem, WeeklyStatusReport } from "@/lib/report-data"
import { Button } from "@/components/ui/button"

interface ActionItemsSectionProps {
  report: WeeklyStatusReport
  isEditing?: boolean
  onActionItemsChange?: (items: ActionItem[]) => void
}

export function ActionItemsSection({
  report,
  isEditing = false,
  onActionItemsChange,
}: ActionItemsSectionProps) {
  const count = report.actionItems.length

  const handleAddItem = () => {
    if (onActionItemsChange) {
      onActionItemsChange([
        ...report.actionItems,
        { item: "New action item", owner: "Owner", due: new Date().toISOString().split("T")[0], status: "PENDING" },
      ])
    }
  }

  const handleUpdateItem = (index: number, item: ActionItem) => {
    if (onActionItemsChange) {
      const newItems = [...report.actionItems]
      newItems[index] = item
      onActionItemsChange(newItems)
    }
  }

  const handleDeleteItem = (index: number) => {
    if (onActionItemsChange) {
      const newItems = report.actionItems.filter((_, i) => i !== index)
      onActionItemsChange(newItems)
    }
  }

  return (
    <SectionCard
      title="Action Items"
      icon={ListTodo}
      badge={
        <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
          {count} open
        </span>
      }
    >
      {count === 0 ? (
        <p className="text-sm text-muted-foreground">No open action items.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {report.actionItems.map((item, i) => (
            <li key={i} className="rounded-lg border border-border bg-secondary/40 p-4">
              {isEditing ? (
                <div className="flex flex-col gap-3">
                  <div className="flex gap-2">
                    <textarea
                      value={item.item}
                      onChange={(e) => handleUpdateItem(i, { ...item, item: e.target.value })}
                      className="flex-1 text-sm p-2 border rounded-md resize-none bg-background text-foreground"
                      rows={2}
                    />
                    <Button
                      onClick={() => handleDeleteItem(i)}
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={item.owner}
                      onChange={(e) => handleUpdateItem(i, { ...item, owner: e.target.value })}
                      className="text-xs p-2 border rounded-md bg-background text-foreground"
                      placeholder="Owner"
                    />
                    <input
                      type="date"
                      value={item.due}
                      onChange={(e) => handleUpdateItem(i, { ...item, due: e.target.value })}
                      className="text-xs p-2 border rounded-md bg-background text-foreground"
                    />
                    <select
                      value={item.status}
                      onChange={(e) => handleUpdateItem(i, { ...item, status: e.target.value as ActionItem["status"] })}
                      className="text-xs p-2 border rounded-md bg-background text-foreground"
                    >
                      <option value="DONE">Done</option>
                      <option value="IN PROGRESS">In Progress</option>
                      <option value="PENDING">Pending</option>
                      <option value="BLOCKED">Blocked</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={item.notes || ""}
                    onChange={(e) => handleUpdateItem(i, { ...item, notes: e.target.value })}
                    className="text-xs p-2 border rounded-md bg-background text-foreground"
                    placeholder="Notes"
                  />
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="text-sm font-medium leading-relaxed text-foreground text-pretty">{item.item}</p>
                    <ItemStatusBadge status={item.status} />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted-foreground">
                    <span>
                      <span className="font-semibold text-foreground">Owner:</span> {item.owner}
                    </span>
                    <span>
                      <span className="font-semibold text-foreground">Due:</span> {item.due}
                    </span>
                  </div>
                  {item.notes && (
                    <p className="mt-2 text-xs italic text-muted-foreground text-pretty">{item.notes}</p>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      )}
      {isEditing && (
        <Button
          onClick={handleAddItem}
          variant="outline"
          size="sm"
          className="mt-3 w-full"
        >
          + Add Action Item
        </Button>
      )}
    </SectionCard>
  )
}
