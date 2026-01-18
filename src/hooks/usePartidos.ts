"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import type { Match } from "@/types"

interface UsePartidosOptions {
  jornada?: number
  estado?: "pendiente" | "en_juego" | "finalizado" | "aplazado"
  limit?: number
}

export function usePartidos(options: UsePartidosOptions = {}) {
  const [partidos, setPartidos] = useState<Match[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchPartidos() {
      try {
        setIsLoading(true)
        const supabase = createClient()

        let query = supabase
          .from("matches")
          .select(`
            *,
            equipo_local:teams!matches_equipo_local_id_fkey(*),
            equipo_visitante:teams!matches_equipo_visitante_id_fkey(*),
            competition:competitions(*)
          `)
          .order("fecha_hora", { ascending: true })

        if (options.estado) {
          query = query.eq("estado", options.estado)
        }

        if (options.jornada) {
          query = query.eq("jornada", options.jornada)
        }

        if (options.limit) {
          query = query.limit(options.limit)
        }

        const { data, error: fetchError } = await query

        if (fetchError) throw fetchError

        setPartidos((data as Match[]) || [])
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Error al cargar partidos"))
        console.error("Error fetching partidos:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchPartidos()
  }, [options.jornada, options.estado, options.limit])

  return { partidos, isLoading, error }
}

// Hook para próximos partidos
export function useProximosPartidos(limit: number = 5) {
  return usePartidos({
    estado: "pendiente",
    limit,
  })
}
