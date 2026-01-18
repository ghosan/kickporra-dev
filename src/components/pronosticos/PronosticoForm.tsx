"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { predictionSchema } from "@/lib/validations"
import { useCreatePronostico } from "@/hooks/usePronosticos"
import { Loader2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import type { Match, Prediction } from "@/types"

interface PronosticoFormProps {
  match: Match
  ligaId: string
  pronosticoExistente?: Prediction | null
  onSuccess?: () => void
  disabled?: boolean
}

type PronosticoFormData = {
  goles_local: number
  goles_visitante: number
}

export function PronosticoForm({
  match,
  ligaId,
  pronosticoExistente,
  onSuccess,
  disabled = false,
}: PronosticoFormProps) {
  const { createOrUpdate, isLoading } = useCreatePronostico()
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<PronosticoFormData>({
    resolver: zodResolver(predictionSchema),
    defaultValues: {
      goles_local: pronosticoExistente?.goles_local || 0,
      goles_visitante: pronosticoExistente?.goles_visitante || 0,
    },
  })

  // Verificar si el partido ya empezó o está bloqueado
  const fechaPartido = new Date(match.fecha_hora)
  const ahora = new Date()
  const puedePronosticar = fechaPartido > ahora && match.estado === "pendiente" && !disabled

  const onSubmit = async (data: PronosticoFormData) => {
    if (!puedePronosticar) {
      setError("Este partido ya no se puede pronosticar")
      return
    }

    setError(null)

    const { error } = await createOrUpdate(match.id, ligaId, data.goles_local, data.goles_visitante)

    if (error) {
      setError(error.message || "Error al guardar el pronóstico")
      toast({
        title: "Error",
        description: error.message || "No se pudo guardar el pronóstico",
        variant: "destructive",
      })
    } else {
      toast({
        title: "¡Pronóstico guardado!",
        description: "Tu pronóstico se ha guardado correctamente",
      })
      onSuccess?.()
    }
  }

  const golesLocal = watch("goles_local")
  const golesVisitante = watch("goles_visitante")

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      {error && (
        <div className="text-sm text-destructive bg-destructive/10 p-2 rounded">
          {error}
        </div>
      )}

      <div className="flex items-center gap-4">
        {/* Goles Local */}
        <div className="flex-1">
          <Label htmlFor={`goles_local_${match.id}`} className="text-xs text-muted-foreground">
            {match.equipo_local?.nombre_corto || "Local"}
          </Label>
          <Input
            id={`goles_local_${match.id}`}
            type="number"
            min="0"
            max="99"
            {...register("goles_local", { valueAsNumber: true })}
            disabled={!puedePronosticar || isLoading}
            className="text-center font-bold text-lg"
          />
        </div>

        <div className="text-lg font-semibold text-muted-foreground pt-5">-</div>

        {/* Goles Visitante */}
        <div className="flex-1">
          <Label htmlFor={`goles_visitante_${match.id}`} className="text-xs text-muted-foreground">
            {match.equipo_visitante?.nombre_corto || "Visitante"}
          </Label>
          <Input
            id={`goles_visitante_${match.id}`}
            type="number"
            min="0"
            max="99"
            {...register("goles_visitante", { valueAsNumber: true })}
            disabled={!puedePronosticar || isLoading}
            className="text-center font-bold text-lg"
          />
        </div>
      </div>

      {errors.goles_local && (
        <p className="text-xs text-destructive">{errors.goles_local.message}</p>
      )}
      {errors.goles_visitante && (
        <p className="text-xs text-destructive">{errors.goles_visitante.message}</p>
      )}

      {puedePronosticar ? (
        <Button type="submit" size="sm" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Guardando...
            </>
          ) : pronosticoExistente ? (
            "Actualizar Pronóstico"
          ) : (
            "Guardar Pronóstico"
          )}
        </Button>
      ) : (
        <div className="text-xs text-muted-foreground text-center py-2">
          {pronosticoExistente ? (
            <div>
              <p>Tu pronóstico: {pronosticoExistente.goles_local} - {pronosticoExistente.goles_visitante}</p>
              {match.estado === "finalizado" && (
                <p className="text-green-600 font-medium mt-1">
                  Puntos: {pronosticoExistente.puntos_obtenidos}
                </p>
              )}
            </div>
          ) : (
            <p>Este partido ya no se puede pronosticar</p>
          )}
        </div>
      )}
    </form>
  )
}
