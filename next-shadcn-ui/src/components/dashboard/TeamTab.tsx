"use client"

import { PlusIcon } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useDashboard } from "@/lib/store"
import { initials, ROLES } from "@/lib/ui-helpers"
import { MemberForm } from "@/components/dashboard/MemberForm"
import { ConfirmDialog } from "@/components/dashboard/ConfirmDialog"

export function TeamTab() {
  const { members, projects, deleteMember } = useDashboard()

  const roleLabel = (value: string) =>
    ROLES.find((r) => r.value === value)?.label ?? value
  const projectTitle = (id: string | null) =>
    id ? projects.find((p) => p.id === id)?.title ?? "—" : "—"

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Miembros del Equipo ({members.length})</CardTitle>
            <CardDescription>
              Gestiona los miembros de tu equipo y sus roles
            </CardDescription>
          </div>
          <MemberForm
            trigger={
              <Button>
                <PlusIcon className="mr-2 h-4 w-4" />
                Nuevo Miembro
              </Button>
            }
          />
        </div>
      </CardHeader>
      <CardContent>
        {members.length === 0 ? (
          <p className="py-8 text-center text-muted-foreground">
            No hay miembros registrados.
          </p>
        ) : (
          <div className="space-y-4">
            {members.map((member) => (
              <div
                key={member.userId}
                className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback>{initials(member.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">{member.name}</p>
                      <Badge variant="outline">{roleLabel(member.role)}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {member.position}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {member.email} · {member.phone || "sin teléfono"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Proyecto: {projectTitle(member.projectId)}
                      {member.birthdate ? ` · Nac: ${member.birthdate}` : ""}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={member.isActive ? "default" : "secondary"}>
                    {member.isActive ? "Activo" : "Inactivo"}
                  </Badge>
                  <MemberForm
                    member={member}
                    trigger={
                      <Button size="sm" variant="outline">
                        Editar
                      </Button>
                    }
                  />
                  <ConfirmDialog
                    title="Eliminar miembro"
                    description={`Se eliminará a ${member.name} del equipo.`}
                    onConfirm={() => deleteMember(member.userId)}
                    trigger={
                      <Button size="sm" variant="destructive">
                        Eliminar
                      </Button>
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
