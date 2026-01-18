"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { ClasificacionRow } from "./ClasificacionRow"
import { EmptyState } from "@/components/shared/EmptyState"
import { Trophy } from "lucide-react"
import type { ClasificacionEntry } from "@/types"

interface TablaClasificacionProps {
  clasificacion: ClasificacionEntry[]
  isLoading?: boolean
  currentUserId?: string
}

export function TablaClasificacion({
  clasificacion,
  isLoading = false,
  currentUserId,
}: TablaClasificacionProps) {
  if (isLoading) {
    return (
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">#</TableHead>
              <TableHead>Usuario</TableHead>
              <TableHead className="text-right">PJ</TableHead>
              <TableHead className="text-right">Puntos</TableHead>
              <TableHead className="text-right">Promedio</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[1, 2, 3, 4, 5].map((i) => (
              <TableRow key={i}>
                <TableCell>
                  <Skeleton className="h-4 w-8" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-32" />
                </TableCell>
                <TableCell className="text-right">
                  <Skeleton className="h-4 w-12" />
                </TableCell>
                <TableCell className="text-right">
                  <Skeleton className="h-4 w-16" />
                </TableCell>
                <TableCell className="text-right">
                  <Skeleton className="h-4 w-16" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )
  }

  if (clasificacion.length === 0) {
    return (
      <EmptyState
        icon={Trophy}
        title="No hay clasificación"
        description="Aún no hay miembros en esta liga o no hay datos suficientes para mostrar una clasificación."
      />
    )
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-16">#</TableHead>
            <TableHead>Usuario</TableHead>
            <TableHead className="text-right">PJ</TableHead>
            <TableHead className="text-right">Puntos</TableHead>
            <TableHead className="text-right">Promedio</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {clasificacion.map((entry) => (
            <ClasificacionRow
              key={entry.user_id}
              entry={entry}
              isCurrentUser={entry.user_id === currentUserId}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
