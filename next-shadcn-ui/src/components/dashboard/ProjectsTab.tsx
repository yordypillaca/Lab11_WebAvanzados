"use client"

import { PlusIcon, UsersIcon } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useDashboard } from "@/lib/store"
import { priorityVariant, projectStatusVariant } from "@/lib/ui-helpers"
import { ProjectForm } from "@/components/dashboard/ProjectForm"
import { ProjectDetails } from "@/components/dashboard/ProjectDetails"
import { ConfirmDialog } from "@/components/dashboard/ConfirmDialog"

export function ProjectsTab() {
  const { projects, deleteProject } = useDashboard()

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Proyectos ({projects.length})</h2>
          <p className="text-sm text-muted-foreground">
            Crea, edita y elimina proyectos
          </p>
        </div>
        <ProjectForm
          trigger={
            <Button>
              <PlusIcon className="mr-2 h-4 w-4" />
              Nuevo Proyecto
            </Button>
          }
        />
      </div>

      {projects.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            No hay proyectos. Crea el primero con “Nuevo Proyecto”.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </div>
                  <Badge variant={projectStatusVariant(project.status)}>
                    {project.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="space-y-3">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progreso</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <UsersIcon className="h-4 w-4" />
                      {project.memberIds.length} miembros
                    </span>
                    <Badge variant={priorityVariant(project.priority)}>
                      {project.priority}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <ProjectDetails
                      project={project}
                      trigger={
                        <Button size="sm" variant="secondary">
                          Ver detalles
                        </Button>
                      }
                    />
                    <ProjectForm
                      project={project}
                      trigger={
                        <Button size="sm" variant="outline">
                          Editar
                        </Button>
                      }
                    />
                    <ConfirmDialog
                      title="Eliminar proyecto"
                      description={`Se eliminará “${project.title}” y sus tareas asociadas. Esta acción no se puede deshacer.`}
                      onConfirm={() => deleteProject(project.id)}
                      trigger={
                        <Button size="sm" variant="destructive">
                          Eliminar
                        </Button>
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
