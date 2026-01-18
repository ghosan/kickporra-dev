"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Trophy, Calendar, Copy, ExternalLink } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { CompartirLiga } from "./CompartirLiga"
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import type { Liga } from "@/types"

interface LigaCardProps {
  liga: Liga
  esCreador?: boolean
  puntosEnLiga?: number
  posicion?: number
  totalMiembros?: number
  onSalir?: () => void
}

export function LigaCard({
  liga,
  esCreador = false,
  puntosEnLiga = 0,
  posicion,
  totalMiembros = 0,
  onSalir,
}: LigaCardProps) {
  const [showCompartir, setShowCompartir] = useState(false)

  const handleCopyCode = () => {
    navigator.clipboard.writeText(liga.codigo)
    toast({
      title: "Código copiado",
      description: `El código ${liga.codigo} se ha copiado al portapapeles`,
    })
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-1">{liga.nombre}</CardTitle>
            <CardDescription className="mt-1">
              {liga.descripcion || "Sin descripción"}
            </CardDescription>
          </div>
          {esCreador && (
            <Badge variant="outline" className="ml-2">
              Creador
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Información de la liga */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{totalMiembros} {totalMiembros === 1 ? "miembro" : "miembros"}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Trophy className="h-4 w-4" />
            <span>
              {posicion ? `Posición #${posicion}` : "Sin posición"}
            </span>
          </div>
        </div>

        {/* Mis estadísticas en esta liga */}
        <div className="p-3 bg-muted rounded-lg">
          <p className="text-xs text-muted-foreground mb-1">Mis Puntos en esta Liga</p>
          <p className="text-2xl font-bold">{puntosEnLiga.toLocaleString()}</p>
        </div>

        {/* Código de la liga */}
        <div className="flex items-center justify-between p-3 border rounded-lg">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Código de la Liga</p>
            <p className="text-lg font-mono font-bold">{liga.codigo}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCopyCode}
            className="shrink-0"
          >
            <Copy className="h-4 w-4" />
          </Button>
        </div>

        {/* Fecha de creación */}
        {liga.created_at && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>
              Creada el {format(new Date(liga.created_at), "d MMM yyyy", { locale: es })}
            </span>
          </div>
        )}

        {/* Acciones */}
        <div className="flex gap-2 pt-2">
          <Link href={`/clasificacion?liga=${liga.id}`} className="flex-1">
            <Button variant="outline" className="w-full">
              <Trophy className="mr-2 h-4 w-4" />
              Ver Clasificación
            </Button>
          </Link>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setShowCompartir(!showCompartir)}
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>

        {/* Compartir Liga */}
        {showCompartir && (
          <div className="pt-2 border-t">
            <CompartirLiga liga={liga} onClose={() => setShowCompartir(false)} />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
