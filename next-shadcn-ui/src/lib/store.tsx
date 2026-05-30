"use client"

import * as React from "react"

export type ProjectStatus = "Planificado" | "En progreso" | "En revisión" | "Completado"
export type Priority = "Baja" | "Media" | "Alta" | "Urgente"
export type TaskStatus = "Pendiente" | "En progreso" | "Completado"

export interface TeamMember {
  userId: string
  role: string
  name: string
  email: string
  position: string
  birthdate: string
  phone: string
  projectId: string | null
  isActive: boolean
}

export interface Project {
  id: string
  title: string
  description: string
  status: ProjectStatus
  priority: Priority
  category: string
  progress: number
  memberIds: string[]
}

export interface Task {
  id: string
  description: string
  projectId: string
  status: TaskStatus
  priority: Priority
  userId: string
  dateline: string
}

export interface AppSettings {
  appName: string
  language: string
  timezone: string
  emailNotifications: boolean
  pushNotifications: boolean
  weeklyReport: boolean
  itemsPerPage: number
}

const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2, 10)

const seedMembers: TeamMember[] = [
  { userId: "u1", role: "admin", name: "María García", email: "maria@example.com", position: "Frontend Developer", birthdate: "1994-03-12", phone: "+51 987 654 321", projectId: "p1", isActive: true },
  { userId: "u2", role: "developer", name: "Juan Pérez", email: "juan@example.com", position: "Backend Developer", birthdate: "1992-07-08", phone: "+51 987 111 222", projectId: "p1", isActive: true },
  { userId: "u3", role: "designer", name: "Ana López", email: "ana@example.com", position: "UI/UX Designer", birthdate: "1996-11-25", phone: "+51 987 333 444", projectId: "p2", isActive: false },
  { userId: "u4", role: "devops", name: "Carlos Ruiz", email: "carlos@example.com", position: "DevOps Engineer", birthdate: "1990-01-30", phone: "+51 987 555 666", projectId: "p4", isActive: true },
  { userId: "u5", role: "manager", name: "Laura Martínez", email: "laura@example.com", position: "Project Manager", birthdate: "1988-09-15", phone: "+51 987 777 888", projectId: "p1", isActive: true },
]

const seedProjects: Project[] = [
  { id: "p1", title: "E-commerce Platform", description: "Plataforma de comercio electrónico con Next.js", status: "En progreso", priority: "Alta", category: "web", progress: 65, memberIds: ["u1", "u2", "u5"] },
  { id: "p2", title: "Mobile App", description: "Aplicación móvil con React Native", status: "En revisión", priority: "Media", category: "mobile", progress: 90, memberIds: ["u3"] },
  { id: "p3", title: "Dashboard Analytics", description: "Panel de análisis con visualizaciones", status: "Planificado", priority: "Media", category: "web", progress: 20, memberIds: [] },
  { id: "p4", title: "API Gateway", description: "Microservicios con Node.js", status: "En progreso", priority: "Alta", category: "web", progress: 45, memberIds: ["u4"] },
  { id: "p5", title: "Design System", description: "Librería de componentes reutilizables", status: "Completado", priority: "Baja", category: "design", progress: 100, memberIds: [] },
  { id: "p6", title: "Marketing Website", description: "Sitio web institucional", status: "En progreso", priority: "Media", category: "marketing", progress: 75, memberIds: [] },
]

const seedTasks: Task[] = [
  { id: "t1", description: "Implementar autenticación", projectId: "p1", status: "En progreso", priority: "Alta", userId: "u1", dateline: "2025-11-15" },
  { id: "t2", description: "Diseñar pantalla de perfil", projectId: "p2", status: "Pendiente", priority: "Media", userId: "u3", dateline: "2025-11-20" },
  { id: "t3", description: "Configurar CI/CD", projectId: "p4", status: "Completado", priority: "Alta", userId: "u4", dateline: "2025-11-10" },
  { id: "t4", description: "Optimizar queries SQL", projectId: "p1", status: "En progreso", priority: "Urgente", userId: "u2", dateline: "2025-11-12" },
  { id: "t5", description: "Documentar API endpoints", projectId: "p4", status: "Pendiente", priority: "Baja", userId: "u5", dateline: "2025-11-25" },
  { id: "t6", description: "Crear componente de carrito", projectId: "p1", status: "Pendiente", priority: "Media", userId: "u1", dateline: "2025-12-01" },
  { id: "t7", description: "Pruebas de integración mobile", projectId: "p2", status: "Pendiente", priority: "Alta", userId: "u3", dateline: "2025-12-05" },
  { id: "t8", description: "Definir paleta del Design System", projectId: "p5", status: "Completado", priority: "Baja", userId: "u3", dateline: "2025-10-28" },
  { id: "t9", description: "Configurar dominio y hosting", projectId: "p6", status: "En progreso", priority: "Media", userId: "u4", dateline: "2025-11-30" },
  { id: "t10", description: "Redactar contenido institucional", projectId: "p6", status: "Pendiente", priority: "Baja", userId: "u5", dateline: "2025-12-10" },
  { id: "t11", description: "Implementar dashboard de métricas", projectId: "p3", status: "Pendiente", priority: "Alta", userId: "u2", dateline: "2025-12-15" },
  { id: "t12", description: "Integrar pasarela de pago", projectId: "p1", status: "Pendiente", priority: "Urgente", userId: "u2", dateline: "2025-12-20" },
]

const defaultSettings: AppSettings = {
  appName: "Dashboard de Proyectos",
  language: "es",
  timezone: "America/Lima",
  emailNotifications: true,
  pushNotifications: false,
  weeklyReport: true,
  itemsPerPage: 5,
}

interface DashboardContextValue {
  projects: Project[]
  members: TeamMember[]
  tasks: Task[]
  settings: AppSettings
  addProject: (data: Omit<Project, "id">) => void
  updateProject: (id: string, data: Partial<Project>) => void
  deleteProject: (id: string) => void
  addMember: (data: Omit<TeamMember, "userId">) => void
  updateMember: (userId: string, data: Partial<TeamMember>) => void
  deleteMember: (userId: string) => void
  addTask: (data: Omit<Task, "id">) => void
  updateTask: (id: string, data: Partial<Task>) => void
  deleteTask: (id: string) => void
  updateSettings: (data: Partial<AppSettings>) => void
}

const DashboardContext = React.createContext<DashboardContextValue | null>(null)

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = React.useState<Project[]>(seedProjects)
  const [members, setMembers] = React.useState<TeamMember[]>(seedMembers)
  const [tasks, setTasks] = React.useState<Task[]>(seedTasks)
  const [settings, setSettings] = React.useState<AppSettings>(defaultSettings)

  const value: DashboardContextValue = {
    projects,
    members,
    tasks,
    settings,
    addProject: (data) => setProjects((prev) => [...prev, { ...data, id: uid() }]),
    updateProject: (id, data) =>
      setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p))),
    deleteProject: (id) => {
      setProjects((prev) => prev.filter((p) => p.id !== id))
      setTasks((prev) => prev.filter((t) => t.projectId !== id))
    },
    addMember: (data) => setMembers((prev) => [...prev, { ...data, userId: uid() }]),
    updateMember: (userId, data) =>
      setMembers((prev) => prev.map((m) => (m.userId === userId ? { ...m, ...data } : m))),
    deleteMember: (userId) => setMembers((prev) => prev.filter((m) => m.userId !== userId)),
    addTask: (data) => setTasks((prev) => [...prev, { ...data, id: uid() }]),
    updateTask: (id, data) =>
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t))),
    deleteTask: (id) => setTasks((prev) => prev.filter((t) => t.id !== id)),
    updateSettings: (data) => setSettings((prev) => ({ ...prev, ...data })),
  }

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
}

export function useDashboard() {
  const ctx = React.useContext(DashboardContext)
  if (!ctx) {
    throw new Error("useDashboard debe usarse dentro de <DashboardProvider>")
  }
  return ctx
}
