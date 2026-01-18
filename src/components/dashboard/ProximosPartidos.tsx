"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Calendar, Clock } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import type { Match } from "@/types"

interface ProximosPartidosProps {
  partidos?: Match[]
  isLoading?: boolean
}

export function ProximosPartidos({ partidos = [], isLoading = false }: ProximosPartidosProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Próximos Partidos</CardTitle>
          <CardDescription>Jornada actual</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-3 w-32" />
              </div>
              <Skeleton className="h-9 w-24" />
            </div>
          ))}
        </CardContent>
      </Card>
    )
  }

  if (!partidos || partidos.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Próximos Partidos</CardTitle>
          <CardDescription>Jornada actual</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-8">
            No hay partidos próximos
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Próximos Partidos</CardTitle>
        <CardDescription>Jornada {partidos[0]?.jornada || "actual"}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {partidos.slice(0, 5).map((partido) => {
          const fecha = new Date(partido.fecha_hora)
          const ahora = new Date()
          const puedePronosticar = fecha > ahora && partido.estado === "pendiente"

          return (
            <div
              key={partido.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-medium">{partido.equipo_local?.nombre_corto || "LOC"}</span>
                  <span className="text-muted-foreground">vs</span>
                  <span className="font-medium">{partido.equipo_visitante?.nombre_corto || "VIS"}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {format(fecha, "EEEE, d MMM", { locale: es })}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {format(fecha, "HH:mm")}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {partido.estado === "en_juego" && (
                  <Badge variant="destructive">EN VIVO</Badge>
                )}
                {puedePronosticar ? (
                  <Link href={`/pronosticos?match=${partido.id}`}>
                    <Button size="sm">Pronosticar</Button>
                  </Link>
                ) : (
                  <Button size="sm" variant="outline" disabled>
                    {fecha <= ahora ? "Finalizado" : "Bloqueado"}
                  </Button>
                )}
              </div>
            </div>
          )
        })}
        {partidos.length > 5 && (
          <Link href="/pronosticos">
            <Button variant="outline" className="w-full">
              Ver todos los partidos
            </Button>
          </Link>
        )}
      </CardContent>
    </Card>
  )
}
