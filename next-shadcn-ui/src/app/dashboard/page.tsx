"use client"

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { DashboardProvider, useDashboard } from "@/lib/store"
import { OverviewTab } from "@/components/dashboard/OverviewTab"
import { ProjectsTab } from "@/components/dashboard/ProjectsTab"
import { TasksTab } from "@/components/dashboard/TasksTab"
import { TeamTab } from "@/components/dashboard/TeamTab"
import { SettingsTab } from "@/components/dashboard/SettingsTab"

function DashboardHeader() {
  const { settings } = useDashboard()
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-slate-900 mb-2">
        {settings.appName}
      </h1>
      <p className="text-slate-600">
        Gestiona tus proyectos y tareas con shadcn/ui
      </p>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <DashboardProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
        <div className="max-w-7xl mx-auto">
          <DashboardHeader />

          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overview">Resumen</TabsTrigger>
              <TabsTrigger value="projects">Proyectos</TabsTrigger>
              <TabsTrigger value="tasks">Tareas</TabsTrigger>
              <TabsTrigger value="team">Equipo</TabsTrigger>
              <TabsTrigger value="settings">Configuración</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <OverviewTab />
            </TabsContent>

            <TabsContent value="projects" className="space-y-4">
              <ProjectsTab />
            </TabsContent>

            <TabsContent value="tasks" className="space-y-4">
              <TasksTab />
            </TabsContent>

            <TabsContent value="team" className="space-y-4">
              <TeamTab />
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <SettingsTab />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </DashboardProvider>
  )
}
