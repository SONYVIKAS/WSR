import { MessageSquareText, Trash2 } from "lucide-react"
import { SectionCard } from "./section-card"
import type { WeeklyStatusReport } from "@/lib/report-data"
import { Button } from "@/components/ui/button"

interface TalkingPointsSectionProps {
  report: WeeklyStatusReport
  isEditing?: boolean
  onTalkingPointsChange?: (points: string[]) => void
}

export function TalkingPointsSection({
  report,
  isEditing = false,
  onTalkingPointsChange,
}: TalkingPointsSectionProps) {
  const handleAddPoint = () => {
    if (onTalkingPointsChange) {
      onTalkingPointsChange([...report.talkingPoints, "New talking point"])
    }
  }

  const handleUpdatePoint = (index: number, value: string) => {
    if (onTalkingPointsChange) {
      const newPoints = [...report.talkingPoints]
      newPoints[index] = value
      onTalkingPointsChange(newPoints)
    }
  }

  const handleDeletePoint = (index: number) => {
    if (onTalkingPointsChange) {
      const newPoints = report.talkingPoints.filter((_, i) => i !== index)
      onTalkingPointsChange(newPoints)
    }
  }

  return (
    <SectionCard title="This Week — Talking Points" icon={MessageSquareText}>
      <ul className="flex flex-col gap-3">
        {report.talkingPoints.map((point, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            {isEditing ? (
              <div className="flex flex-1 gap-2 items-start">
                <textarea
                  value={point}
                  onChange={(e) => handleUpdatePoint(i, e.target.value)}
                  className="flex-1 text-sm p-2 border rounded-md resize-none bg-background text-foreground"
                  rows={2}
                />
                <Button
                  onClick={() => handleDeletePoint(i)}
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            ) : (
              <p className="text-sm leading-relaxed text-foreground text-pretty">{point}</p>
            )}
          </li>
        ))}
      </ul>
      {isEditing && (
        <Button
          onClick={handleAddPoint}
          variant="outline"
          size="sm"
          className="mt-3 w-full"
        >
          + Add Talking Point
        </Button>
      )}
    </SectionCard>
  )
}
