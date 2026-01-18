"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useLigas } from "@/hooks/useLigas"
import { Skeleton } from "@/components/ui/skeleton"

interface FiltrosClasificacionProps {
  ligaIdSeleccionada?: string
  onLigaChange: (ligaId: string) => void
}

export function FiltrosClasificacion({
  ligaIdSeleccionada,
  onLigaChange,
}: FiltrosClasificacionProps) {
  const { ligas, isLoading } = useLigas()

  if (isLoading) {
    return (
      <div className="flex items-center gap-4">
        <Label className="whitespace-nowrap">Liga:</Label>
        <Skeleton className="h-10 w-64" />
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
          para ver clasificaciones.
        </p>
      </div>
    )
  }

  // Si solo hay una liga, seleccionarla automáticamente
  if (ligas.length === 1 && !ligaIdSeleccionada) {
    onLigaChange(ligas[0].id)
  }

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
