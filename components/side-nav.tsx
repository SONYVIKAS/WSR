"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"

export interface Project {
  id: string
  name: string
  createdAt: Date
}

interface SideNavProps {
  selectedProjectId: string
  onSelectProject: (projectId: string) => void
  onAddProject: (project: Project) => void
  onDeleteProject: (projectId: string) => void
  projects: Project[]
}

export function SideNav({
  selectedProjectId,
  onSelectProject,
  onAddProject,
  onDeleteProject,
  projects,
}: SideNavProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [newProjectName, setNewProjectName] = useState("")

  const handleAddProject = () => {
    if (newProjectName.trim()) {
      const newProject: Project = {
        id: Date.now().toString(),
        name: newProjectName,
        createdAt: new Date(),
      }
      onAddProject(newProject)
      setNewProjectName("")
      setIsAdding(false)
      onSelectProject(newProject.id)
    }
  }

  return (
    <div className="w-64 bg-slate-100 dark:bg-slate-950 h-screen border-r border-slate-200 dark:border-slate-800 flex flex-col">
      {/* Header */}
      <div className=" border-b border-slate-200 dark:border-slate-800">
        <img src="boolean.png" alt="" />
  
      </div>

      {/* Projects List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {projects.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-4">
            No projects yet
          </p>
        ) : (
          projects.map((project) => (
            <div
              key={project.id}
              className={`group flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                selectedProjectId === project.id
                  ? "text-white"
                  : "bg-white dark:bg-slate-900 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
              style={selectedProjectId === project.id ? { backgroundColor: "lab(31 4.24 -38.93)" } : {}}
              onClick={() => onSelectProject(project.id)}
            >
              <span className="text-sm font-medium truncate">{project.name}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteProject(project.id)
                }}
                className={`p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity ${
                  selectedProjectId === project.id
                    ? "hover:opacity-80"
                    : "hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
                title="Delete project"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Add Project Section */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
        {isAdding ? (
          <div className="space-y-2">
            <input
              type="text"
              placeholder="Project name"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddProject()
                if (e.key === "Escape") {
                  setIsAdding(false)
                  setNewProjectName("")
                }
              }}
              autoFocus
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-2">
              <Button
                onClick={handleAddProject}
                variant="default"
                size="sm"
                className="flex-1"
              >
                Add
              </Button>
              <Button
                onClick={() => {
                  setIsAdding(false)
                  setNewProjectName("")
                }}
                variant="outline"
                size="sm"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button
            onClick={() => setIsAdding(true)}
            variant="default"
            size="default"
            className="w-full gap-2"
          >
            <Plus className="w-4 h-4" />
            New Project
          </Button>
        )}
      </div>
    </div>
  )
}
