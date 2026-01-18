"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import type { News } from "@/types"

interface UseNoticiasOptions {
  limit?: number
  publicado?: boolean
}

export function useNoticias(options: UseNoticiasOptions = {}) {
  const [noticias, setNoticias] = useState<News[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchNoticias() {
      try {
        setIsLoading(true)
        const supabase = createClient()

        let query = supabase
          .from("news")
          .select("*")
          .order("created_at", { ascending: false })

        if (options.publicado !== undefined) {
          query = query.eq("publicado", options.publicado)
        } else {
          query = query.eq("publicado", true)
        }

        if (options.limit) {
          query = query.limit(options.limit)
        }

        const { data, error: fetchError } = await query

        if (fetchError) throw fetchError

        setNoticias((data as News[]) || [])
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Error al cargar noticias"))
        console.error("Error fetching noticias:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchNoticias()
  }, [options.limit, options.publicado])

  return { noticias, isLoading, error }
}
