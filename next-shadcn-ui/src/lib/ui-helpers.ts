import type { Priority, ProjectStatus, TaskStatus } from "@/lib/store"

type BadgeVariant = "default" | "secondary" | "destructive" | "outline" | "ghost" | "link"

export const projectStatusVariant = (status: ProjectStatus): BadgeVariant => {
  switch (status) {
    case "Completado":
      return "default"
    case "En revisión":
      return "secondary"
    case "En progreso":
      return "secondary"
    case "Planificado":
      return "outline"
    default:
      return "outline"
  }
}

export const taskStatusVariant = (status: TaskStatus): BadgeVariant => {
  switch (status) {
    case "Completado":
      return "default"
    case "En progreso":
      return "secondary"
    case "Pendiente":
      return "outline"
    default:
      return "outline"
  }
}

export const priorityVariant = (priority: Priority): BadgeVariant => {
  switch (priority) {
    case "Urgente":
      return "destructive"
    case "Alta":
      return "default"
    case "Media":
      return "secondary"
    case "Baja":
      return "outline"
    default:
      return "outline"
  }
}

export const PROJECT_STATUSES: ProjectStatus[] = [
  "Planificado",
  "En progreso",
  "En revisión",
  "Completado",
]

export const TASK_STATUSES: TaskStatus[] = ["Pendiente", "En progreso", "Completado"]

export const PRIORITIES: Priority[] = ["Baja", "Media", "Alta", "Urgente"]

export const CATEGORIES: { value: string; label: string }[] = [
  { value: "web", label: "Desarrollo Web" },
  { value: "mobile", label: "Desarrollo Mobile" },
  { value: "design", label: "Diseño" },
  { value: "marketing", label: "Marketing" },
  { value: "other", label: "Otro" },
]

export const ROLES: { value: string; label: string }[] = [
  { value: "admin", label: "Administrador" },
  { value: "manager", label: "Project Manager" },
  { value: "developer", label: "Desarrollador" },
  { value: "designer", label: "Diseñador" },
  { value: "devops", label: "DevOps" },
]

export const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
