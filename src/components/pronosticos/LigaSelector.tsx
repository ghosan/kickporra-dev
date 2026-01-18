"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useLigas } from "@/hooks/useLigas"
import { Skeleton } from "@/components/ui/skeleton"
import type { Liga } from "@/types"

interface LigaSelectorProps {
  ligaIdSeleccionada?: string
  onLigaChange: (ligaId: string) => void
}

export function LigaSelector({ ligaIdSeleccionada, onLigaChange }: LigaSelectorProps) {
  const { ligas, isLoading } = useLigas()

  if (isLoading) {
    return (
      <div className="flex items-center gap-4">
        <Label className="whitespace-nowrap">Liga:</Label>
        <Skeleton className="h-10 w-48" />
      </div>
    )
  }

  if (!ligas || ligas.length === 0) {
    return (
      <div className="rounded-lg border border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 p-4">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          ⚠️ No estás en ninguna liga.{" "}
          <a href="/mis-ligas" className="font-medium underline">
            Únete a una liga
          </a>{" "}
          para hacer pronósticos.
        </p>
      </div>
    )
  }

  // Si solo hay una liga, seleccionarla automáticamente
  if (ligas.length === 1 && !ligaIdSeleccionada) {
    onLigaChange(ligas[0].id)
  }

  // Si hay ligaIdSeleccionada, asegurarse de que existe en las ligas
  const ligaSeleccionada = ligas.find((l) => l.id === ligaIdSeleccionada) || ligas[0]

  return (
    <div className="flex items-center gap-4">
      <Label htmlFor="liga" className="whitespace-nowrap">
        Liga:
      </Label>
      <Select
        value={ligaSeleccionada?.id || ""}
        onValueChange={onLigaChange}
      >
        <SelectTrigger id="liga" className="w-64">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ligas.map((liga) => (
            <SelectItem key={liga.id} value={liga.id}>
              {liga.nombre}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span className="text-sm text-muted-foreground">
        {ligas.length} {ligas.length === 1 ? "liga" : "ligas"}
      </span>
    </div>
  )
}
