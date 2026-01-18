"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface JornadaSelectorProps {
  jornadaActual: number
  jornadaSeleccionada: number
  totalJornadas: number
  onJornadaChange: (jornada: number) => void
}

export function JornadaSelector({
  jornadaActual,
  jornadaSeleccionada,
  totalJornadas,
  onJornadaChange,
}: JornadaSelectorProps) {
  const jornadas = Array.from({ length: totalJornadas }, (_, i) => i + 1)

  const handlePrev = () => {
    if (jornadaSeleccionada > 1) {
      onJornadaChange(jornadaSeleccionada - 1)
    }
  }

  const handleNext = () => {
    if (jornadaSeleccionada < totalJornadas) {
      onJornadaChange(jornadaSeleccionada + 1)
    }
  }

  return (
    <div className="flex items-center gap-4">
      <Label htmlFor="jornada" className="whitespace-nowrap">
        Jornada:
      </Label>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={handlePrev}
          disabled={jornadaSeleccionada === 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Select
          value={jornadaSeleccionada.toString()}
          onValueChange={(value) => onJornadaChange(parseInt(value))}
        >
          <SelectTrigger id="jornada" className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {jornadas.map((jornada) => (
              <SelectItem key={jornada} value={jornada.toString()}>
                Jornada {jornada}
                {jornada === jornadaActual && " (Actual)"}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          size="icon"
          onClick={handleNext}
          disabled={jornadaSeleccionada === totalJornadas}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      {jornadaSeleccionada === jornadaActual && (
        <span className="text-sm text-muted-foreground">Jornada actual</span>
      )}
    </div>
  )
}
