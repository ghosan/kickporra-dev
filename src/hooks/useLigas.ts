"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useAuthStore } from "@/store/useAuthStore"
import type { Liga } from "@/types"

export function useLigas() {
  const [ligas, setLigas] = useState<Liga[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const { user } = useAuthStore()

  useEffect(() => {
    async function fetchLigas() {
      if (!user) {
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)
        const supabase = createClient()

        // Obtener ligas del usuario
        const { data: miembros, error: miembrosError } = await supabase
          .from("liga_members")
          .select(`
            liga:ligas(*)
          `)
          .eq("user_id", user.id)

        if (miembrosError) throw miembrosError

        const ligasData = miembros
          ?.map((m: { liga: Liga | null }) => m.liga)
          .filter((liga: Liga | null): liga is Liga => liga !== null) || []

        setLigas(ligasData)
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Error al cargar ligas"))
        console.error("Error fetching ligas:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchLigas()
  }, [user])

  return { ligas, isLoading, error }
}

// Hook para obtener la liga principal del usuario
export function useLigaPrincipal() {
  const { ligas, isLoading } = useLigas()
  const ligaPrincipal = ligas.length > 0 ? ligas[0] : null
  return { liga: ligaPrincipal, isLoading }
}
