"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useAuthStore } from "@/store/useAuthStore"
import type { ClasificacionEntry, LigaMember, Profile } from "@/types"

interface UseClasificacionOptions {
  ligaId?: string
  limit?: number
}

export function useClasificacion(options: UseClasificacionOptions = {}) {
  const [clasificacion, setClasificacion] = useState<ClasificacionEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const { user } = useAuthStore()

  useEffect(() => {
    async function fetchClasificacion() {
      if (!options.ligaId || !user) {
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)
        const supabase = createClient()

        // Obtener miembros de la liga con sus datos
        const { data: miembros, error: miembrosError } = await supabase
          .from("liga_members")
          .select(`
            *,
            user:profiles(*)
          `)
          .eq("liga_id", options.ligaId)
          .order("puntos_en_liga", { ascending: false })

        if (miembrosError) throw miembrosError

        // Transformar a formato de clasificación
        const clasificacionData: ClasificacionEntry[] =
          miembros?.map((miembro: LigaMember & { user: Profile }, index: number) => ({
            posicion: index + 1,
            user_id: miembro.user_id,
            usuario: miembro.user,
            puntos: miembro.puntos_en_liga || 0,
            partidos: miembro.partidos_en_liga || 0,
            promedio:
              miembro.partidos_en_liga > 0
                ? (miembro.puntos_en_liga || 0) / miembro.partidos_en_liga
                : 0,
          })) || []

        // Aplicar límite si existe
        const result = options.limit
          ? clasificacionData.slice(0, options.limit)
          : clasificacionData

        setClasificacion(result)
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Error al cargar clasificación"))
        console.error("Error fetching clasificación:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchClasificacion()
  }, [options.ligaId, options.limit, user])

  return { clasificacion, isLoading, error }
}
