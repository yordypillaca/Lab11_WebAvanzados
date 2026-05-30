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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"
import { useDashboard, type Project } from "@/lib/store"
import {
  CATEGORIES,
  PRIORITIES,
  PROJECT_STATUSES,
} from "@/lib/ui-helpers"

type FormState = {
  title: string
  description: string
  category: string
  priority: string
  status: string
  progress: number
  memberIds: string[]
}

const emptyForm: FormState = {
  title: "",
  description: "",
  category: "",
  priority: "",
  status: "Planificado",
  progress: 0,
  memberIds: [],
}

export function ProjectForm({
  project,
  trigger,
}: {
  project?: Project
  trigger: React.ReactNode
}) {
  const { addProject, updateProject, members } = useDashboard()
  const isEdit = Boolean(project)

  const [open, setOpen] = React.useState(false)
  const [submitting, setSubmitting] = React.useState(false)
  const [errors, setErrors] = React.useState<string[]>([])
  const [form, setForm] = React.useState<FormState>(emptyForm)

  React.useEffect(() => {
    if (open) {
      setErrors([])
      setForm(
        project
          ? {
              title: project.title,
              description: project.description,
              category: project.category,
              priority: project.priority,
              status: project.status,
              progress: project.progress,
              memberIds: project.memberIds,
            }
          : emptyForm
      )
    }
  }, [open, project])

  const toggleMember = (id: string) =>
    setForm((f) => ({
      ...f,
      memberIds: f.memberIds.includes(id)
        ? f.memberIds.filter((m) => m !== id)
        : [...f.memberIds, id],
    }))

  const validate = () => {
    const e: string[] = []
    if (!form.title.trim()) e.push("El nombre del proyecto es obligatorio.")
    if (!form.category) e.push("Debes seleccionar una categoría.")
    if (!form.priority) e.push("Debes seleccionar una prioridad.")
    if (form.progress < 0 || form.progress > 100)
      e.push("El progreso debe estar entre 0 y 100.")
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
    // Simula una petición al backend
    setTimeout(() => {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        priority: form.priority as Project["priority"],
        status: form.status as Project["status"],
        progress: Number(form.progress),
        memberIds: form.memberIds,
      }
      if (isEdit && project) {
        updateProject(project.id, payload)
      } else {
        addProject(payload)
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
              {isEdit ? "Editar Proyecto" : "Crear Nuevo Proyecto"}
            </DialogTitle>
            <DialogDescription>
              {isEdit
                ? "Modifica la información del proyecto y guarda los cambios."
                : "Completa la información del proyecto. Click en guardar cuando termines."}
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

            <div className="grid gap-2">
              <Label htmlFor="title">
                Nombre del Proyecto <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                placeholder="Mi Proyecto Increíble"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Descripción</Label>
              <Input
                id="description"
                placeholder="Breve descripción del proyecto..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>
                  Categoría <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.category}
                  onValueChange={(value) =>
                    setForm({ ...form, category: value as string })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecciona categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label>
                  Prioridad <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.priority}
                  onValueChange={(value) =>
                    setForm({ ...form, priority: value as string })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecciona prioridad" />
                  </SelectTrigger>
                  <SelectContent>
                    {PRIORITIES.map((p) => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>Estado</Label>
                <Select
                  value={form.status}
                  onValueChange={(value) =>
                    setForm({ ...form, status: value as string })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecciona estado" />
                  </SelectTrigger>
                  <SelectContent>
                    {PROJECT_STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="progress">Progreso (%)</Label>
                <Input
                  id="progress"
                  type="number"
                  min={0}
                  max={100}
                  value={form.progress}
                  onChange={(e) =>
                    setForm({ ...form, progress: Number(e.target.value) })
                  }
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Miembros del equipo</Label>
              <div className="grid gap-2 rounded-md border p-3 sm:grid-cols-2">
                {members.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No hay miembros registrados.
                  </p>
                )}
                {members.map((m) => (
                  <label
                    key={m.userId}
                    className="flex items-center gap-2 text-sm"
                  >
                    <Checkbox
                      checked={form.memberIds.includes(m.userId)}
                      onCheckedChange={() => toggleMember(m.userId)}
                    />
                    {m.name}
                  </label>
                ))}
              </div>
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
                : "Crear Proyecto"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
