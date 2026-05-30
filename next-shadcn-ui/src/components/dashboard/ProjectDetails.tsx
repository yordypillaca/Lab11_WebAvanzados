"use client"

import * as React from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useDashboard, type Project } from "@/lib/store"
import {
  initials,
  priorityVariant,
  projectStatusVariant,
  taskStatusVariant,
  CATEGORIES,
} from "@/lib/ui-helpers"

export function ProjectDetails({
  project,
  trigger,
}: {
  project: Project
  trigger: React.ReactNode
}) {
  const { members, tasks } = useDashboard()
  const projectMembers = members.filter((m) =>
    project.memberIds.includes(m.userId)
  )
  const projectTasks = tasks.filter((t) => t.projectId === project.id)
  const categoryLabel =
    CATEGORIES.find((c) => c.value === project.category)?.label ??
    project.category

  return (
    <Dialog>
      <DialogTrigger render={trigger as React.ReactElement} />
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {project.title}
            <Badge variant={projectStatusVariant(project.status)}>
              {project.status}
            </Badge>
          </DialogTitle>
          <DialogDescription>{project.description}</DialogDescription>
        </DialogHeader>

        <div className="grid max-h-[60vh] gap-4 overflow-y-auto py-2">
          <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            <div>
              <p className="text-muted-foreground">Categoría</p>
              <p className="font-medium">{categoryLabel}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Prioridad</p>
              <Badge variant={priorityVariant(project.priority)}>
                {project.priority}
              </Badge>
            </div>
            <div>
              <p className="text-muted-foreground">Progreso</p>
              <p className="font-medium">{project.progress}%</p>
            </div>
          </div>

          <div className="w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-2 bg-primary transition-all"
              style={{ width: `${project.progress}%` }}
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">
              Miembros asignados ({projectMembers.length})
            </p>
            {projectMembers.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Sin miembros asignados.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {projectMembers.map((m) => (
                  <div key={m.userId} className="flex items-center gap-2">
                    <Avatar className="size-7">
                      <AvatarFallback className="text-xs">
                        {initials(m.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{m.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {m.position}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">
              Tareas del proyecto ({projectTasks.length})
            </p>
            {projectTasks.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Este proyecto no tiene tareas.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {projectTasks.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between rounded-md border p-2 text-sm"
                  >
                    <span>{t.description}</span>
                    <Badge variant={taskStatusVariant(t.status)}>
                      {t.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
