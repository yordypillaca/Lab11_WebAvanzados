"use client"

import {
  FolderKanbanIcon,
  CheckCircle2Icon,
  ClockIcon,
  UsersIcon,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useDashboard } from "@/lib/store"
import { initials, taskStatusVariant } from "@/lib/ui-helpers"

export function OverviewTab() {
  const { projects, tasks, members } = useDashboard()

  const inProgressProjects = projects.filter(
    (p) => p.status === "En progreso"
  ).length
  const completedTasks = tasks.filter((t) => t.status === "Completado").length
  const pendingTasks = tasks.filter((t) => t.status === "Pendiente").length
  const activeMembers = members.filter((m) => m.isActive).length
  const avgProgress = projects.length
    ? Math.round(
        projects.reduce((acc, p) => acc + p.progress, 0) / projects.length
      )
    : 0

  const stats = [
    {
      title: "Total Proyectos",
      value: projects.length,
      hint: `${inProgressProjects} en progreso`,
      icon: FolderKanbanIcon,
    },
    {
      title: "Tareas Completadas",
      value: completedTasks,
      hint: `de ${tasks.length} tareas`,
      icon: CheckCircle2Icon,
    },
    {
      title: "Tareas Pendientes",
      value: pendingTasks,
      hint: `progreso medio ${avgProgress}%`,
      icon: ClockIcon,
    },
    {
      title: "Miembros Activos",
      value: activeMembers,
      hint: `de ${members.length} miembros`,
      icon: UsersIcon,
    },
  ]

  const recentTasks = [...tasks].slice(-4).reverse()

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Actividad Reciente</CardTitle>
          <CardDescription>Últimas tareas registradas</CardDescription>
        </CardHeader>
        <CardContent>
          {recentTasks.length === 0 ? (
            <p className="text-sm text-muted-foreground">Sin actividad.</p>
          ) : (
            <div className="space-y-4">
              {recentTasks.map((task) => {
                const assignee =
                  members.find((m) => m.userId === task.userId)?.name ??
                  "Sin asignar"
                const project =
                  projects.find((p) => p.id === task.projectId)?.title ?? "—"
                return (
                  <div key={task.id} className="flex items-center gap-4">
                    <Avatar>
                      <AvatarFallback>{initials(assignee)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-medium leading-none">
                        {assignee}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {task.description}{" "}
                        <span className="font-medium">· {project}</span>
                      </p>
                    </div>
                    <Badge variant={taskStatusVariant(task.status)}>
                      {task.status}
                    </Badge>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
