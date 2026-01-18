"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuthStore } from "@/store/useAuthStore"
import { useLigas } from "@/hooks/useLigas"
import { createClient } from "@/lib/supabase/client"
import { LigaCard } from "@/components/ligas/LigaCard"
import { CrearLigaModal } from "@/components/ligas/CrearLigaModal"
import { UnirseLigaModal } from "@/components/ligas/UnirseLigaModal"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { PlusCircle, Users } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { InfoIcon } from "lucide-react"

function MisLigasContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, isLoading: authLoading, isInitialized, initialize } = useAuthStore()

  // Detectar modo demo
  const isDemoMode = typeof window !== 'undefined' && 
                     (process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ||
                      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
                      process.env.NEXT_PUBLIC_SUPABASE_URL === 'tu_url_de_supabase')

  const { ligas, isLoading: ligasLoading } = useLigas()
  const [crearLigaOpen, setCrearLigaOpen] = useState(false)
  const [unirseLigaOpen, setUnirseLigaOpen] = useState(false)

  // Verificar si hay código en la URL para unirse
  const codigoJoin = searchParams?.get("join")

  useEffect(() => {
    if (!isInitialized && !isDemoMode) {
      initialize()
    }
  }, [isInitialized, initialize, isDemoMode])

  useEffect(() => {
    // Solo redirigir si NO estamos en modo demo y no hay usuario
    if (!isDemoMode && isInitialized && !authLoading && !user) {
      router.push("/login")
    }
  }, [user, authLoading, isInitialized, router, isDemoMode])

  useEffect(() => {
    // Si hay código en la URL, abrir modal de unirse
    if (codigoJoin && !isDemoMode) {
      setUnirseLigaOpen(true)
    }
  }, [codigoJoin, isDemoMode])

  // Obtener estadísticas de cada liga
  const [ligasConEstadisticas, setLigasConEstadisticas] = useState<any[]>([])

  useEffect(() => {
    async function fetchEstadisticas() {
      if (!user || !ligas || ligas.length === 0 || isDemoMode) {
        setLigasConEstadisticas([])
        return
      }

      try {
        const supabase = createClient()
        const ligasConData = await Promise.all(
          ligas.map(async (liga) => {
            // Obtener estadísticas del usuario en la liga
            const { data: member } = await supabase
              .from("liga_members")
              .select("*")
              .eq("liga_id", liga.id)
              .eq("user_id", user.id)
              .single()

            // Contar total de miembros
            const { count } = await supabase
              .from("liga_members")
              .select("*", { count: "exact", head: true })
              .eq("liga_id", liga.id)

            // Calcular posición
            const { data: allMembers } = await supabase
              .from("liga_members")
              .select("puntos_en_liga, user_id")
              .eq("liga_id", liga.id)
              .order("puntos_en_liga", { ascending: false })

            let posicion: number | undefined
            if (allMembers) {
              const index = allMembers.findIndex((m: { puntos_en_liga: number; user_id: string }) => m.user_id === user.id)
              posicion = index >= 0 ? index + 1 : undefined
            }

            return {
              ...liga,
              esCreador: liga.creador_id === user.id,
              puntosEnLiga: member?.puntos_en_liga || 0,
              posicion,
              totalMiembros: count || 0,
            }
          })
        )

        setLigasConEstadisticas(ligasConData)
      } catch (error) {
        console.error("Error fetching estadisticas:", error)
      }
    }

    fetchEstadisticas()
  }, [ligas, user, isDemoMode])

  if (authLoading || (!isDemoMode && !isInitialized)) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      </div>
    )
  }

  if (!isDemoMode && !user) {
    return null
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Mis Ligas</h1>
          <p className="text-muted-foreground">
            Gestiona tus ligas privadas y únete a nuevas
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setUnirseLigaOpen(true)} variant="outline">
            <Users className="mr-2 h-4 w-4" />
            Unirse
          </Button>
          <Button onClick={() => setCrearLigaOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Crear Liga
          </Button>
        </div>
      </div>

      {/* Lista de Ligas */}
      {ligasLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      ) : ligasConEstadisticas.length === 0 && !isDemoMode ? (
        <Alert>
          <InfoIcon className="h-4 w-4" />
          <AlertDescription>
            No estás en ninguna liga todavía.{" "}
            <Button
              variant="link"
              className="p-0 h-auto"
              onClick={() => setCrearLigaOpen(true)}
            >
              Crea una nueva liga
            </Button>{" "}
            o{" "}
            <Button
              variant="link"
              className="p-0 h-auto"
              onClick={() => setUnirseLigaOpen(true)}
            >
              únete a una existente
            </Button>
            .
          </AlertDescription>
        </Alert>
      ) : isDemoMode ? (
        <Alert>
          <InfoIcon className="h-4 w-4" />
          <AlertDescription>
            En modo demo, las ligas no están disponibles. Configura Supabase para usar esta funcionalidad.
          </AlertDescription>
        </Alert>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ligasConEstadisticas.map((liga) => (
            <LigaCard
              key={liga.id}
              liga={liga}
              esCreador={liga.esCreador}
              puntosEnLiga={liga.puntosEnLiga}
              posicion={liga.posicion}
              totalMiembros={liga.totalMiembros}
            />
          ))}
        </div>
      )}

      {/* Modales */}
      <CrearLigaModal open={crearLigaOpen} onOpenChange={setCrearLigaOpen} />
      <UnirseLigaModal
        open={unirseLigaOpen}
        onOpenChange={setUnirseLigaOpen}
        codigoPrellenado={codigoJoin || ""}
      />
    </div>
  )
}

export default function MisLigasPage() {
  return (
    <Suspense fallback={<Skeleton className="h-64 w-full" />}>
      <MisLigasContent />
    </Suspense>
  )
}
