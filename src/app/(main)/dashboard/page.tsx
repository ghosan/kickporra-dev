"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/useAuthStore"
import { StatsCard } from "@/components/dashboard/StatsCard"
import { ProximosPartidos } from "@/components/dashboard/ProximosPartidos"
import { ClasificacionMini } from "@/components/dashboard/ClasificacionMini"
import { NoticiasRecientes } from "@/components/dashboard/NoticiasRecientes"
import { useProximosPartidos } from "@/hooks/usePartidos"
import { useClasificacion } from "@/hooks/useClasificacion"
import { useLigaPrincipal } from "@/hooks/useLigas"
import { useNoticias } from "@/hooks/useNoticias"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

export default function DashboardPage() {
  const router = useRouter()
  const { user, profile, isLoading: authLoading, isInitialized, initialize } = useAuthStore()
  const { partidos, isLoading: partidosLoading } = useProximosPartidos(5)
  const { liga, isLoading: ligaLoading } = useLigaPrincipal()
  const { clasificacion, isLoading: clasificacionLoading } = useClasificacion({
    ligaId: liga?.id,
    limit: 3,
  })
  const { noticias, isLoading: noticiasLoading } = useNoticias({ limit: 3 })

  // Detectar modo demo (variable de entorno o sin Supabase configurado)
  const forceDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'
  const isDemoMode = forceDemoMode || !process.env.NEXT_PUBLIC_SUPABASE_URL || 
                     process.env.NEXT_PUBLIC_SUPABASE_URL === 'tu_url_de_supabase'

  useEffect(() => {
    // Solo inicializar auth si NO estamos en modo demo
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

  if (authLoading || (!isDemoMode && !isInitialized)) {
    return (
      <div className="space-y-8">
        <div>
          <Skeleton className="h-10 w-64 mb-2" />
          <Skeleton className="h-5 w-96" />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      </div>
    )
  }

  // En modo demo, no requerir usuario
  if (!isDemoMode && !user) {
    return null
  }

  const puntosTotales = profile?.puntos_totales || 0
  const partidosPronosticados = profile?.partidos_pronosticados || 0
  const promedio =
    partidosPronosticados > 0 ? (puntosTotales / partidosPronosticados).toFixed(1) : "0.0"

  return (
    <div className="space-y-8">
      {/* Demo Mode Banner */}
      {isDemoMode && (
        <div className="bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-400 dark:border-yellow-700 rounded-lg p-4">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            ⚠️ <strong>Modo Demo:</strong> La aplicación está funcionando sin Supabase. 
            Configura las variables de entorno para conectar con la base de datos.
          </p>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            ¡Hola, {profile?.nombre || profile?.alias || "Usuario"}! 👋
          </h1>
          <p className="text-muted-foreground mt-2">
            {isDemoMode 
              ? "Bienvenido al panel de control de KickPorra (Modo Demo)"
              : "Bienvenido a tu panel de control de KickPorra"
            }
          </p>
        </div>
        {!liga && (
          <Link href="/mis-ligas">
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Crear o Unirse a Liga
            </Button>
          </Link>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard
          title="Mis Puntos"
          value={puntosTotales.toLocaleString()}
          description={liga ? `Liga: ${liga.nombre}` : "Aún no estás en ninguna liga"}
          icon="trophy"
        />
        <StatsCard
          title="Mi Posición"
          value={
            clasificacion.length > 0 && user
              ? `#${clasificacion.findIndex((e) => e.user_id === user.id) + 1 || "?"}`
              : "—"
          }
          description={
            liga
              ? `De ${clasificacion.length} en ${liga.nombre}`
              : "Únete a una liga para competir"
          }
          icon="target"
        />
        <StatsCard
          title="Promedio"
          value={`${promedio} pts`}
          description={`${partidosPronosticados} partidos pronosticados`}
          icon="trending"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Próximos Partidos */}
        <ProximosPartidos partidos={partidos} isLoading={partidosLoading} />

        {/* Clasificación Mini */}
        <ClasificacionMini
          clasificacion={clasificacion}
          isLoading={clasificacionLoading || ligaLoading}
          ligaNombre={liga?.nombre || "Tu Liga"}
          ligaId={liga?.id}
        />
      </div>

      {/* Noticias Recientes */}
      <NoticiasRecientes noticias={noticias} isLoading={noticiasLoading} />

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/pronosticos">
          <Button variant="outline" className="w-full h-20 flex-col">
            <span className="text-lg font-semibold">📊 Hacer Pronósticos</span>
            <span className="text-sm text-muted-foreground">Predice los resultados</span>
          </Button>
        </Link>
        <Link href="/mis-ligas">
          <Button variant="outline" className="w-full h-20 flex-col">
            <span className="text-lg font-semibold">👥 Mis Ligas</span>
            <span className="text-sm text-muted-foreground">Gestiona tus ligas</span>
          </Button>
        </Link>
        <Link href="/clasificacion">
          <Button variant="outline" className="w-full h-20 flex-col">
            <span className="text-lg font-semibold">🏆 Clasificación</span>
            <span className="text-sm text-muted-foreground">Ver rankings</span>
          </Button>
        </Link>
      </div>
    </div>
  )
}
