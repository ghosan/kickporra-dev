"use client"

import { TableRow, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import type { ClasificacionEntry } from "@/types"

interface ClasificacionRowProps {
  entry: ClasificacionEntry
  isCurrentUser?: boolean
}

const podiumIcons = [
  { posicion: 1, icon: Trophy, color: "text-yellow-500" },
  { posicion: 2, icon: Medal, color: "text-gray-400" },
  { posicion: 3, icon: Award, color: "text-amber-600" },
]

export function ClasificacionRow({ entry, isCurrentUser = false }: ClasificacionRowProps) {
  const podium = podiumIcons.find((p) => p.posicion === entry.posicion)
  const PodiumIcon = podium?.icon
  const iconColor = podium?.color

  // Icono de tendencia
  const getTendenciaIcon = () => {
    if (!entry.tendencia) return null
    
    switch (entry.tendencia) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-green-600" />
      case "down":
        return <TrendingDown className="h-3 w-3 text-red-600" />
      case "equal":
        return <Minus className="h-3 w-3 text-gray-400" />
    }
  }

  const nombreUsuario = entry.usuario?.nombre || entry.usuario?.alias || "Usuario"
  const iniciales = nombreUsuario
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "U"

  return (
    <TableRow
      className={isCurrentUser ? "bg-primary/5 font-medium" : ""}
    >
      {/* Posición */}
      <TableCell>
        <div className="flex items-center gap-2">
          {PodiumIcon ? (
            <PodiumIcon className={`h-5 w-5 ${iconColor}`} />
          ) : (
            <span className="text-muted-foreground">{entry.posicion}</span>
          )}
          {isCurrentUser && (
            <Badge variant="outline" className="text-xs">
              Tú
            </Badge>
          )}
        </div>
      </TableCell>

      {/* Usuario */}
      <TableCell>
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs">
              {iniciales}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{nombreUsuario}</div>
            {entry.usuario?.alias && entry.usuario.alias !== entry.usuario.nombre && (
              <div className="text-xs text-muted-foreground">@{entry.usuario.alias}</div>
            )}
          </div>
        </div>
      </TableCell>

      {/* Partidos Jugados */}
      <TableCell className="text-right">
        <span className="text-muted-foreground">{entry.partidos}</span>
      </TableCell>

      {/* Puntos */}
      <TableCell className="text-right">
        <div className="flex items-center justify-end gap-2">
          <span className="font-bold">{entry.puntos.toLocaleString()}</span>
          {getTendenciaIcon()}
        </div>
      </TableCell>

      {/* Promedio */}
      <TableCell className="text-right">
        <span className="text-muted-foreground">{entry.promedio.toFixed(1)}</span>
      </TableCell>
    </TableRow>
  )
}
