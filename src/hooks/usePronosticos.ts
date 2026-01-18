"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useAuthStore } from "@/store/useAuthStore"
import type { Prediction, Match } from "@/types"

interface UsePronosticosOptions {
  ligaId?: string
  jornada?: number
  matchId?: string
}

export function usePronosticos(options: UsePronosticosOptions = {}) {
  const [pronosticos, setPronosticos] = useState<Prediction[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const { user } = useAuthStore()

  useEffect(() => {
    async function fetchPronosticos() {
      if (!user) {
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)
        const supabase = createClient()

        let query = supabase
          .from("predictions")
          .select(`
            *,
            match:matches(*,
              equipo_local:teams!matches_equipo_local_id_fkey(*),
              equipo_visitante:teams!matches_equipo_visitante_id_fkey(*),
              competition:competitions(*)
            ),
            liga:ligas(*)
          `)
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })

        if (options.ligaId) {
          query = query.eq("liga_id", options.ligaId)
        }

        if (options.matchId) {
          query = query.eq("match_id", options.matchId)
        }

        const { data, error: fetchError } = await query

        if (fetchError) throw fetchError

        setPronosticos((data as Prediction[]) || [])
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Error al cargar pronósticos"))
        console.error("Error fetching pronosticos:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchPronosticos()
  }, [user, options.ligaId, options.matchId])

  return { pronosticos, isLoading, error, refetch: () => {} }
}

// Hook para obtener pronóstico de un partido específico
export function usePronostico(matchId: string, ligaId?: string) {
  const { pronosticos, isLoading, error } = usePronosticos({ matchId, ligaId })
  return {
    pronostico: pronosticos[0] || null,
    isLoading,
    error,
  }
}

// Hook para crear/actualizar pronóstico
export function useCreatePronostico() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const { user } = useAuthStore()

  const createOrUpdate = async (
    matchId: string,
    ligaId: string,
    golesLocal: number,
    golesVisitante: number
  ) => {
    if (!user) {
      setError(new Error("No hay usuario autenticado"))
      return { error: new Error("No hay usuario autenticado") }
    }

    setIsLoading(true)
    setError(null)

    try {
      const supabase = createClient()

      // Verificar si ya existe un pronóstico
      const { data: existing } = await supabase
        .from("predictions")
        .select("id")
        .eq("user_id", user.id)
        .eq("match_id", matchId)
        .eq("liga_id", ligaId)
        .single()

      if (existing) {
        // Actualizar pronóstico existente
        const { error: updateError } = await supabase
          .from("predictions")
          .update({
            goles_local: golesLocal,
            goles_visitante: golesVisitante,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existing.id)

        if (updateError) throw updateError

        setIsLoading(false)
        return { error: null }
      } else {
        // Crear nuevo pronóstico
        const { error: insertError } = await supabase.from("predictions").insert({
          user_id: user.id,
          match_id: matchId,
          liga_id: ligaId,
          goles_local: golesLocal,
          goles_visitante: golesVisitante,
        })

        if (insertError) throw insertError

        setIsLoading(false)
        return { error: null }
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Error al guardar pronóstico")
      setError(error)
      setIsLoading(false)
      return { error }
    }
  }

  return { createOrUpdate, isLoading, error }
}
