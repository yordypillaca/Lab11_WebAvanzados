"use client"

import * as React from "react"
import { CheckCircle2Icon } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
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
import { useDashboard, type AppSettings } from "@/lib/store"

export function SettingsTab() {
  const { settings, updateSettings } = useDashboard()
  const [form, setForm] = React.useState<AppSettings>(settings)
  const [saving, setSaving] = React.useState(false)
  const [saved, setSaved] = React.useState(false)

  const set = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setSaved(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    setTimeout(() => {
      updateSettings(form)
      setSaving(false)
      setSaved(true)
    }, 1200)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Configuración</CardTitle>
        <CardDescription>
          Administra las preferencias de tu cuenta y del dashboard
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
          {saved && (
            <Alert>
              <CheckCircle2Icon />
              <AlertTitle>Configuración guardada</AlertTitle>
              <AlertDescription>
                Tus preferencias se actualizaron correctamente.
              </AlertDescription>
            </Alert>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="appName">Nombre de la aplicación</Label>
              <Input
                id="appName"
                value={form.appName}
                onChange={(e) => set("appName", e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label>Idioma</Label>
              <Select
                value={form.language}
                onValueChange={(v) => set("language", v as string)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="pt">Português</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label>Zona horaria</Label>
              <Select
                value={form.timezone}
                onValueChange={(v) => set("timezone", v as string)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="America/Lima">América / Lima</SelectItem>
                  <SelectItem value="America/Bogota">
                    América / Bogotá
                  </SelectItem>
                  <SelectItem value="America/Mexico_City">
                    América / Ciudad de México
                  </SelectItem>
                  <SelectItem value="Europe/Madrid">Europa / Madrid</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="itemsPerPage">
                Elementos por página (Tareas)
              </Label>
              <Input
                id="itemsPerPage"
                type="number"
                min={1}
                max={20}
                value={form.itemsPerPage}
                onChange={(e) =>
                  set("itemsPerPage", Math.max(1, Number(e.target.value)))
                }
              />
            </div>
          </div>

          <div className="space-y-3 rounded-lg border p-4">
            <p className="text-sm font-medium">Notificaciones</p>
            <div className="flex items-center justify-between">
              <Label htmlFor="emailNotifications" className="font-normal">
                Notificaciones por email
              </Label>
              <Switch
                id="emailNotifications"
                checked={form.emailNotifications}
                onCheckedChange={(c) => set("emailNotifications", c)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="pushNotifications" className="font-normal">
                Notificaciones push
              </Label>
              <Switch
                id="pushNotifications"
                checked={form.pushNotifications}
                onCheckedChange={(c) => set("pushNotifications", c)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="weeklyReport" className="font-normal">
                Reporte semanal
              </Label>
              <Switch
                id="weeklyReport"
                checked={form.weeklyReport}
                onCheckedChange={(c) => set("weeklyReport", c)}
              />
            </div>
          </div>

          <Button type="submit" disabled={saving}>
            {saving && <Spinner className="mr-2" />}
            {saving ? "Guardando..." : "Guardar configuración"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
