"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { PronosticoForm } from "./PronosticoForm"
import { usePronostico } from "@/hooks/usePronosticos"
import { Skeleton } from "@/components/ui/skeleton"
import type { Match, Prediction } from "@/types"

interface PronosticoCardProps {
  match: Match
  ligaId: string
}

export function PronosticoCard({ match, ligaId }: PronosticoCardProps) {
  const { pronostico, isLoading } = usePronostico(match.id, ligaId)
  const fechaPartido = new Date(match.fecha_hora)
  const ahora = new Date()
  const puedePronosticar = fechaPartido > ahora && match.estado === "pendiente"
  const partidoFinalizado = match.estado === "finalizado"

  // Calcular tiempo hasta el partido
  const tiempoRestante = fechaPartido.getTime() - ahora.getTime()
  const diasRestantes = Math.floor(tiempoRestante / (1000 * 60 * 60 * 24))
  const horasRestantes = Math.floor((tiempoRestante % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <CardTitle className="text-lg">
            <div className="flex items-center gap-3">
              <span className="font-medium">{match.equipo_local?.nombre_corto || "LOC"}</span>
              <span className="text-muted-foreground">vs</span>
              <span className="font-medium">{match.equipo_visitante?.nombre_corto || "VIS"}</span>
            </div>
          </CardTitle>
          {match.estado === "en_juego" && (
            <Badge variant="destructive">EN VIVO</Badge>
          )}
          {partidoFinalizado && (
            <Badge variant="outline">Finalizado</Badge>
          )}
          {!puedePronosticar && !partidoFinalizado && match.estado === "pendiente" && (
            <Badge variant="secondary">Bloqueado</Badge>
          )}
        </div>
        <CardDescription>
          <div className="flex flex-wrap items-center gap-4 text-sm mt-2">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {format(fechaPartido, "EEEE, d MMM yyyy", { locale: es })}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {format(fechaPartido, "HH:mm")}
            </div>
            {puedePronosticar && (
              <div className="text-muted-foreground">
                {diasRestantes > 0
                  ? `Faltan ${diasRestantes} día${diasRestantes > 1 ? "s" : ""}`
                  : horasRestantes > 0
                  ? `Faltan ${horasRestantes} hora${horasRestantes > 1 ? "s" : ""}`
                  : "Próximamente"}
              </div>
            )}
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Resultado si el partido está finalizado */}
        {partidoFinalizado && match.goles_local !== null && match.goles_visitante !== null && (
          <div className="mb-4 p-3 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Resultado Final:</p>
            <p className="text-2xl font-bold text-center">
              {match.goles_local} - {match.goles_visitante}
            </p>
          </div>
        )}

        {/* Formulario de pronóstico */}
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-9 w-full" />
          </div>
        ) : (
          <PronosticoForm
            match={match}
            ligaId={ligaId}
            pronosticoExistente={pronostico}
            disabled={!puedePronosticar}
          />
        )}
      </CardContent>
    </Card>
  )
}
