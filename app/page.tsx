"use client"

import { useState } from "react"
import { reportData, emptyReport } from "@/lib/report-data"
import { ReportHeader } from "@/components/report/report-header"
import { SummarySection } from "@/components/report/summary-section"
import { ProgressSection } from "@/components/report/progress-section"
import { MilestonesSection } from "@/components/report/milestones-section"
import { TalkingPointsSection } from "@/components/report/talking-points-section"
import { ActionItemsSection } from "@/components/report/action-items-section"
import { DeliverablesSection } from "@/components/report/deliverables-section"
import { RisksSection } from "@/components/report/risks-section"
import { ReportFooter } from "@/components/report/report-footer"
import type { WeeklyStatusReport } from "@/lib/report-data"
import { Button } from "@/components/ui/button"
import { Download, Edit2, Save, Loader2, Image as ImageIcon } from "lucide-react"
import { SideNav } from "@/components/side-nav"
import type { Project } from "@/components/side-nav"

interface ProjectData {
  id: string
  name: string
  report: WeeklyStatusReport
}

export default function Page() {
  const [projects, setProjects] = useState<ProjectData[]>([
    {
      id: "default-1",
      name: "Project Alpha",
      report: reportData,
    },
  ])

  const [selectedProjectId, setSelectedProjectId] = useState("default-1")
  const [isEditing, setIsEditing] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [isExportingImage, setIsExportingImage] = useState(false)

  const currentProject = projects.find((p) => p.id === selectedProjectId)
  const report = currentProject?.report || reportData

  const handleTalkingPointsChange = (newPoints: string[]) => {
    if (!currentProject) return
    setProjects(
      projects.map((p) =>
        p.id === selectedProjectId
          ? { ...p, report: { ...p.report, talkingPoints: newPoints } }
          : p
      )
    )
  }

  const handleDeliverablesChange = (newDeliverables: string[]) => {
    if (!currentProject) return
    setProjects(
      projects.map((p) =>
        p.id === selectedProjectId
          ? { ...p, report: { ...p.report, deliverables: newDeliverables } }
          : p
      )
    )
  }

  const handleSummaryChange = (summary: string) => {
    if (!currentProject) return
    setProjects(
      projects.map((p) =>
        p.id === selectedProjectId
          ? { ...p, report: { ...p.report, summary } }
          : p
      )
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleMilestonesChange = (milestones: any) => {
    if (!currentProject) return
    setProjects(
      projects.map((p) =>
        p.id === selectedProjectId
          ? { ...p, report: { ...p.report, milestones } }
          : p
      )
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleActionItemsChange = (actionItems: any) => {
    if (!currentProject) return
    setProjects(
      projects.map((p) =>
        p.id === selectedProjectId
          ? { ...p, report: { ...p.report, actionItems } }
          : p
      )
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleRisksChange = (risks: any) => {
    if (!currentProject) return
    setProjects(
      projects.map((p) =>
        p.id === selectedProjectId
          ? { ...p, report: { ...p.report, risks } }
          : p
      )
    )
  }

  const handleReportChange = (newReport: WeeklyStatusReport) => {
    if (!currentProject) return
    setProjects(
      projects.map((p) =>
        p.id === selectedProjectId ? { ...p, report: newReport } : p
      )
    )
  }

  /**
   * Export the report as a pixel-perfect PDF using html2pdf.js.
   * html2pdf renders the live DOM via html2canvas (canvas snapshot) and
   * converts it to PDF — no CSS extraction or re-styling needed.
   */
  const exportPDF = async () => {
    const element = document.getElementById("report-content")
    if (!element || isExporting) return
    setIsExporting(true)

    try {
      if (typeof window === "undefined") return

      // Dynamic imports
      const htmlToImageMod = await import("html-to-image")
      const toPng = htmlToImageMod.toPng
      const jsPdfMod = await import("jspdf")
      // Handle different export structures of jspdf
      const jsPDF = jsPdfMod.default || (jsPdfMod as any).jsPDF || jsPdfMod

      // ── Prepare the element ──────────────────────────────────────────────
      // Force a fixed 960 px width so the two-column grid renders correctly
      const savedStyle = element.getAttribute("style") ?? ""
      element.style.cssText =
        savedStyle +
        ";width:960px !important;max-width:960px !important;position:relative !important;"

      // Hide toolbar / edit-mode controls during capture
      const noPrintEls = Array.from(
        document.querySelectorAll<HTMLElement>(".no-print")
      )
      noPrintEls.forEach((el) => (el.style.display = "none"))

      // ── html-to-image capture ──────────────────────────────────────────────
      const dataUrl = await toPng(element, {
        pixelRatio: 2, // 2× for crisp text
        backgroundColor: '#ffffff', // Solid background
        style: {
          margin: '0', // Ensure no margin offset issues
        }
      })

      // ── Generate PDF ───────────────────────────────────────────────────────
      // Get the image dimensions
      const img = new Image()
      img.src = dataUrl
      await new Promise((resolve) => {
        img.onload = resolve
      })

      const imgWidth = img.width / 2 // Adjust for pixelRatio: 2
      const imgHeight = img.height / 2
      const margin = 20 // 20px margin

      const pdfWidth = imgWidth + margin * 2
      const pdfHeight = imgHeight + margin * 2

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const pdf = new (jsPDF as any)({
        orientation: "portrait",
        unit: "px",
        format: [pdfWidth, pdfHeight],
      })

      // Add image to the single page
      pdf.addImage(dataUrl, 'PNG', margin, margin, imgWidth, imgHeight)

      const filename = `${report.projectTitle}-Report-${new Date().toISOString().split("T")[0]
        }.pdf`

      pdf.save(filename)

      // ── Restore original state ───────────────────────────────────────────
      element.setAttribute("style", savedStyle)
      noPrintEls.forEach((el) => (el.style.display = ""))
    } catch (err) {
      console.error("PDF export failed:", err)
      alert("PDF export failed. Please try again.")
    } finally {
      setIsExporting(false)
    }
  }

  const exportImage = async () => {
    const element = document.getElementById("report-content")
    if (!element || isExportingImage) return
    setIsExportingImage(true)

    try {
      if (typeof window === "undefined") return

      // Dynamic import to avoid SSR issues
      const mod = await import("html-to-image")
      const toPng = mod.toPng

      // ── Prepare the element ──────────────────────────────────────────────
      // Force a fixed 960 px width so the two-column grid renders correctly
      const savedStyle = element.getAttribute("style") ?? ""
      element.style.cssText =
        savedStyle +
        ";width:960px !important;max-width:960px !important;position:relative !important;"

      // Hide toolbar / edit-mode controls during capture
      const noPrintEls = Array.from(
        document.querySelectorAll<HTMLElement>(".no-print")
      )
      noPrintEls.forEach((el) => (el.style.display = "none"))

      // ── html-to-image capture ──────────────────────────────────────────────
      const dataUrl = await toPng(element, {
        pixelRatio: 2, // 2× for crisp text / sharp borders
        backgroundColor: '#ffffff', // Solid background
        style: {
          margin: '0', // Ensure no margin offset issues
        }
      })

      // ── Download image ───────────────────────────────────────────────────
      const link = document.createElement("a")
      const filename = `${report.projectTitle}-Report-${new Date().toISOString().split("T")[0]
        }.png`
      link.download = filename
      link.href = dataUrl
      link.click()

      // ── Restore original state ───────────────────────────────────────────
      element.setAttribute("style", savedStyle)
      noPrintEls.forEach((el) => (el.style.display = ""))
    } catch (err) {
      console.error("Image export failed:", err)
      alert("Image export failed. Please try again.")
    } finally {
      setIsExportingImage(false)
    }
  }

  const handleAddProject = (project: Project) => {
    setProjects([
      ...projects,
      {
        id: project.id,
        name: project.name,
        report: { ...emptyReport, projectTitle: project.name },
      },
    ])
  }

  const handleDeleteProject = (projectId: string) => {
    if (projects.length === 1) {
      alert("Cannot delete the last project")
      return
    }
    const updated = projects.filter((p) => p.id !== projectId)
    setProjects(updated)
    if (selectedProjectId === projectId) {
      setSelectedProjectId(updated[0].id)
    }
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* ── Sidebar ────────────────────────────────────────────────────── */}
      <SideNav
        selectedProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
        onAddProject={handleAddProject}
        onDeleteProject={handleDeleteProject}
        projects={projects.map((p) => ({
          id: p.id,
          name: p.name,
          createdAt: new Date(),
        }))}
      />

      {/* ── Main scrollable area ───────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto">
        <main className="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-8 md:px-6 md:py-10">

          {/* Toolbar — hidden during PDF capture via .no-print */}
          <div className="flex gap-2 justify-end no-print">
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant={isEditing ? "default" : "outline"}
              size="sm"
              className="gap-2"
            >
              {isEditing ? (
                <>
                  <Save className="size-4" />
                  Save Changes
                </>
              ) : (
                <>
                  <Edit2 className="size-4" />
                  Edit Report
                </>
              )}
            </Button>

            <Button
              onClick={exportPDF}
              disabled={isExporting || isExportingImage}
              variant="outline"
              size="sm"
              className="gap-2 min-w-[140px]"
            >
              {isExporting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Generating PDF…
                </>
              ) : (
                <>
                  <Download className="size-4" />
                  Download PDF
                </>
              )}
            </Button>

            <Button
              onClick={exportImage}
              disabled={isExporting || isExportingImage}
              variant="outline"
              size="sm"
              className="gap-2 min-w-[140px]"
            >
              {isExportingImage ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Generating Image…
                </>
              ) : (
                <>
                  <ImageIcon className="size-4" />
                  Download Image
                </>
              )}
            </Button>
          </div>

          {/* ── Report content (captured by html2pdf) ─────────────────── */}
          <div id="report-content" className="flex flex-col gap-5">
            <ReportHeader
              report={report}
              isEditing={isEditing}
              onReportChange={handleReportChange}
            />

            <SummarySection
              report={report}
              isEditing={isEditing}
              onSummaryChange={handleSummaryChange}
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <ProgressSection
                report={report}
                isEditing={isEditing}
                onReportChange={handleReportChange}
              />
              <MilestonesSection
                report={report}
                isEditing={isEditing}
                onMilestonesChange={handleMilestonesChange}
              />
            </div>

            <TalkingPointsSection
              report={report}
              isEditing={isEditing}
              onTalkingPointsChange={handleTalkingPointsChange}
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <ActionItemsSection
                report={report}
                isEditing={isEditing}
                onActionItemsChange={handleActionItemsChange}
              />
              <DeliverablesSection
                report={report}
                isEditing={isEditing}
                onDeliverablesChange={handleDeliverablesChange}
              />
            </div>

            <RisksSection
              report={report}
              isEditing={isEditing}
              onRisksChange={handleRisksChange}
            />

            <ReportFooter report={report} />
          </div>

        </main>
      </div>
    </div>
  )
}
