"use client"

import * as React from "react"
import { AlertCircleIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"
import { DatePicker } from "@/components/dashboard/DatePicker"
import { useDashboard, type TeamMember } from "@/lib/store"
import { ROLES } from "@/lib/ui-helpers"

const NONE = "none"

type FormState = {
  name: string
  email: string
  role: string
  position: string
  birthdate: string
  phone: string
  projectId: string
  isActive: boolean
}

const emptyForm: FormState = {
  name: "",
  email: "",
  role: "",
  position: "",
  birthdate: "",
  phone: "",
  projectId: NONE,
  isActive: true,
}

export function MemberForm({
  member,
  trigger,
}: {
  member?: TeamMember
  trigger: React.ReactNode
}) {
  const { addMember, updateMember, projects } = useDashboard()
  const isEdit = Boolean(member)

  const [open, setOpen] = React.useState(false)
  const [submitting, setSubmitting] = React.useState(false)
  const [errors, setErrors] = React.useState<string[]>([])
  const [form, setForm] = React.useState<FormState>(emptyForm)

  React.useEffect(() => {
    if (open) {
      setErrors([])
      setForm(
        member
          ? {
              name: member.name,
              email: member.email,
              role: member.role,
              position: member.position,
              birthdate: member.birthdate,
              phone: member.phone,
              projectId: member.projectId ?? NONE,
              isActive: member.isActive,
            }
          : emptyForm
      )
    }
  }, [open, member])

  const validate = () => {
    const e: string[] = []
    if (!form.name.trim()) e.push("El nombre es obligatorio.")
    if (!form.email.trim()) e.push("El email es obligatorio.")
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.push("El email no tiene un formato válido.")
    if (!form.role) e.push("Debes seleccionar un rol.")
    if (!form.position.trim()) e.push("El cargo (position) es obligatorio.")
    return e
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate()
    if (validationErrors.length > 0) {
      setErrors(validationErrors)
      return
    }
    setErrors([])
    setSubmitting(true)
    setTimeout(() => {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
        position: form.position.trim(),
        birthdate: form.birthdate,
        phone: form.phone.trim(),
        projectId: form.projectId === NONE ? null : form.projectId,
        isActive: form.isActive,
      }
      if (isEdit && member) {
        updateMember(member.userId, payload)
      } else {
        addMember(payload)
      }
      setSubmitting(false)
      setOpen(false)
    }, 1200)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger as React.ReactElement} />
      <DialogContent className="sm:max-w-[560px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {isEdit ? "Editar Miembro" : "Nuevo Miembro del Equipo"}
            </DialogTitle>
            <DialogDescription>
              Completa los datos del miembro del equipo.
            </DialogDescription>
          </DialogHeader>

          <div className="grid max-h-[60vh] gap-4 overflow-y-auto py-4 pr-1">
            {errors.length > 0 && (
              <Alert variant="destructive">
                <AlertCircleIcon />
                <AlertTitle>Revisa los siguientes campos</AlertTitle>
                <AlertDescription>
                  <ul className="list-inside list-disc">
                    {errors.map((err) => (
                      <li key={err}>{err}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">
                  Nombre <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">
                  Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>
                  Rol <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.role}
                  onValueChange={(value) =>
                    setForm({ ...form, role: value as string })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecciona rol" />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map((r) => (
                      <SelectItem key={r.value} value={r.value}>
                        {r.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="position">
                  Cargo <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="position"
                  placeholder="Frontend Developer"
                  value={form.position}
                  onChange={(e) =>
                    setForm({ ...form, position: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>Fecha de nacimiento</Label>
                <DatePicker
                  value={form.birthdate}
                  onChange={(v) => setForm({ ...form, birthdate: v })}
                  placeholder="Selecciona fecha"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Teléfono</Label>
                <Input
                  id="phone"
                  placeholder="+51 987 654 321"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Proyecto asignado</Label>
              <Select
                value={form.projectId}
                onValueChange={(value) =>
                  setForm({ ...form, projectId: value as string })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Sin proyecto" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NONE}>Sin proyecto</SelectItem>
                  {projects.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between rounded-md border p-3">
              <div>
                <Label htmlFor="isActive">Miembro activo</Label>
                <p className="text-xs text-muted-foreground">
                  Indica si el miembro está activo en el equipo.
                </p>
              </div>
              <Switch
                id="isActive"
                checked={form.isActive}
                onCheckedChange={(checked) =>
                  setForm({ ...form, isActive: checked })
                }
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={submitting}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting && <Spinner className="mr-2" />}
              {submitting
                ? "Guardando..."
                : isEdit
                ? "Guardar Cambios"
                : "Crear Miembro"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
