"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { useDashboard } from "@/lib/store"
import { priorityVariant, taskStatusVariant } from "@/lib/ui-helpers"
import { TaskForm } from "@/components/dashboard/TaskForm"
import { ConfirmDialog } from "@/components/dashboard/ConfirmDialog"

export function TasksTab() {
  const { tasks, projects, members, settings, deleteTask } = useDashboard()
  const [page, setPage] = React.useState(1)

  const perPage = settings.itemsPerPage
  const totalPages = Math.max(1, Math.ceil(tasks.length / perPage))
  const currentPage = Math.min(page, totalPages)

  React.useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  const start = (currentPage - 1) * perPage
  const visibleTasks = tasks.slice(start, start + perPage)

  const projectTitle = (id: string) =>
    projects.find((p) => p.id === id)?.title ?? "—"
  const memberName = (id: string) =>
    members.find((m) => m.userId === id)?.name ?? "—"

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Gestión de Tareas ({tasks.length})</CardTitle>
            <CardDescription>
              Administra todas las tareas de tus proyectos
            </CardDescription>
          </div>
          <TaskForm
            trigger={
              <Button>
                <PlusIcon className="mr-2 h-4 w-4" />
                Nueva Tarea
              </Button>
            }
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-md border">
          <Table>
            <TableCaption>
              Mostrando {visibleTasks.length} de {tasks.length} tareas
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">
                  <Checkbox />
                </TableHead>
                <TableHead>Tarea</TableHead>
                <TableHead>Proyecto</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Prioridad</TableHead>
                <TableHead>Asignado a</TableHead>
                <TableHead>Fecha límite</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleTasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell className="font-medium">
                    {task.description}
                  </TableCell>
                  <TableCell>{projectTitle(task.projectId)}</TableCell>
                  <TableCell>
                    <Badge variant={taskStatusVariant(task.status)}>
                      {task.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={priorityVariant(task.priority)}>
                      {task.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>{memberName(task.userId)}</TableCell>
                  <TableCell>{task.dateline}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <TaskForm
                        task={task}
                        trigger={
                          <Button variant="ghost" size="sm">
                            Editar
                          </Button>
                        }
                      />
                      <ConfirmDialog
                        title="Eliminar tarea"
                        description={`Se eliminará la tarea “${task.description}”.`}
                        onConfirm={() => deleteTask(task.id)}
                        trigger={
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive"
                          >
                            Eliminar
                          </Button>
                        }
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {totalPages > 1 && (
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  text="Anterior"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setPage((p) => Math.max(1, p - 1))
                  }}
                />
              </PaginationItem>
              {Array.from({ length: totalPages }).map((_, i) => (
                <PaginationItem key={i}>
                  <PaginationLink
                    href="#"
                    isActive={i + 1 === currentPage}
                    onClick={(e) => {
                      e.preventDefault()
                      setPage(i + 1)
                    }}
                  >
                    {i + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext
                  text="Siguiente"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setPage((p) => Math.min(totalPages, p + 1))
                  }}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </CardContent>
    </Card>
  )
}
