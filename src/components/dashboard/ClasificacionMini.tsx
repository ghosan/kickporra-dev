"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Trophy, Medal, Award } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { ClasificacionEntry } from "@/types"

interface ClasificacionMiniProps {
  clasificacion?: ClasificacionEntry[]
  isLoading?: boolean
  ligaNombre?: string
  ligaId?: string
}

const podiumIcons = [
  { icon: Trophy, color: "text-yellow-500" },
  { icon: Medal, color: "text-gray-400" },
  { icon: Award, color: "text-amber-600" },
]

export function ClasificacionMini({
  clasificacion = [],
  isLoading = false,
  ligaNombre = "Tu Liga",
  ligaId,
}: ClasificacionMiniProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Top 3 - {ligaNombre}</CardTitle>
          <CardDescription>Clasificación actual</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-8 w-8 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </CardContent>
      </Card>
    )
  }

  const top3 = clasificacion.slice(0, 3)

  if (top3.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Top 3 - {ligaNombre}</CardTitle>
          <CardDescription>Clasificación actual</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-8">
            Aún no hay clasificación disponible
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top 3 - {ligaNombre}</CardTitle>
        <CardDescription>Clasificación actual</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {top3.map((entry, index) => {
          const PodiumIcon = podiumIcons[index]?.icon || Trophy
          const iconColor = podiumIcons[index]?.color || "text-muted-foreground"

          return (
            <div
              key={entry.user_id}
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent/50 transition-colors"
            >
              <div className={`flex-shrink-0 ${iconColor}`}>
                <PodiumIcon className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">
                  {entry.usuario?.nombre || entry.usuario?.alias || "Usuario"}
                  {index === 0 && " 🏆"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {entry.partidos} partidos • Promedio: {entry.promedio.toFixed(1)} pts
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">{entry.puntos}</p>
                <p className="text-xs text-muted-foreground">puntos</p>
              </div>
            </div>
          )
        })}
        {ligaId && (
          <Link href={`/clasificacion?liga=${ligaId}`}>
            <Button variant="outline" className="w-full">
              Ver clasificación completa
            </Button>
          </Link>
        )}
      </CardContent>
    </Card>
  )
}
