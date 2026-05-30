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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"
import { DatePicker } from "@/components/dashboard/DatePicker"
import { useDashboard, type Task } from "@/lib/store"
import { PRIORITIES, TASK_STATUSES } from "@/lib/ui-helpers"

type FormState = {
  description: string
  projectId: string
  status: string
  priority: string
  userId: string
  dateline: string
}

const emptyForm: FormState = {
  description: "",
  projectId: "",
  status: "Pendiente",
  priority: "",
  userId: "",
  dateline: "",
}

export function TaskForm({
  task,
  trigger,
}: {
  task?: Task
  trigger: React.ReactNode
}) {
  const { addTask, updateTask, projects, members } = useDashboard()
  const isEdit = Boolean(task)

  const [open, setOpen] = React.useState(false)
  const [submitting, setSubmitting] = React.useState(false)
  const [errors, setErrors] = React.useState<string[]>([])
  const [form, setForm] = React.useState<FormState>(emptyForm)

  React.useEffect(() => {
    if (open) {
      setErrors([])
      setForm(
        task
          ? {
              description: task.description,
              projectId: task.projectId,
              status: task.status,
              priority: task.priority,
              userId: task.userId,
              dateline: task.dateline,
            }
          : emptyForm
      )
    }
  }, [open, task])

  const validate = () => {
    const e: string[] = []
    if (!form.description.trim()) e.push("La descripción es obligatoria.")
    if (!form.projectId) e.push("Debes seleccionar un proyecto.")
    if (!form.priority) e.push("Debes seleccionar una prioridad.")
    if (!form.userId) e.push("Debes asignar la tarea a un miembro.")
    if (!form.dateline) e.push("Debes seleccionar una fecha límite.")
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
        description: form.description.trim(),
        projectId: form.projectId,
        status: form.status as Task["status"],
        priority: form.priority as Task["priority"],
        userId: form.userId,
        dateline: form.dateline,
      }
      if (isEdit && task) {
        updateTask(task.id, payload)
      } else {
        addTask(payload)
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
              {isEdit ? "Editar Tarea" : "Nueva Tarea"}
            </DialogTitle>
            <DialogDescription>
              Completa la información de la tarea.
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
              <Label htmlFor="description">
                Descripción <span className="text-destructive">*</span>
              </Label>
              <Input
                id="description"
                placeholder="Describe la tarea..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>
                  Proyecto <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.projectId}
                  onValueChange={(value) =>
                    setForm({ ...form, projectId: value as string })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecciona proyecto" />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>
                  Asignado a <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.userId}
                  onValueChange={(value) =>
                    setForm({ ...form, userId: value as string })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecciona miembro" />
                  </SelectTrigger>
                  <SelectContent>
                    {members.map((m) => (
                      <SelectItem key={m.userId} value={m.userId}>
                        {m.name}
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
                    {TASK_STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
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

            <div className="grid gap-2">
              <Label>
                Fecha límite <span className="text-destructive">*</span>
              </Label>
              <DatePicker
                value={form.dateline}
                onChange={(v) => setForm({ ...form, dateline: v })}
                placeholder="Selecciona fecha límite"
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
                : "Crear Tarea"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
