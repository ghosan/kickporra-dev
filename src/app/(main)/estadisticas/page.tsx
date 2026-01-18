"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/useAuthStore"
import { usePronosticos } from "@/hooks/usePronosticos"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { StatsCard } from "@/components/dashboard/StatsCard"
import { EmptyState } from "@/components/shared/EmptyState"
import { TrendingUp, Award, Target, BarChart3 } from "lucide-react"
import { useLigas } from "@/hooks/useLigas"

export default function EstadisticasPage() {
  const router = useRouter()
  const { user, profile, isLoading: authLoading, isInitialized, initialize } = useAuthStore()

  // Detectar modo demo
  const isDemoMode = typeof window !== 'undefined' && 
                     (process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ||
                      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
                      process.env.NEXT_PUBLIC_SUPABASE_URL === 'tu_url_de_supabase')

  const { ligas } = useLigas()
  const { pronosticos, isLoading: pronosticosLoading } = usePronosticos({})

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

  if (authLoading || (!isDemoMode && !isInitialized)) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      </div>
    )
  }

  if (!isDemoMode && !user) {
    return null
  }

  // Calcular estadísticas
  const totalPronosticos = pronosticos.length || 0
  const totalPuntos = pronosticos.reduce((sum, p) => sum + (p.puntos_obtenidos || 0), 0)
  const promedio = totalPronosticos > 0 ? (totalPuntos / totalPronosticos).toFixed(1) : "0.0"

  const partidosAcertados1X2 = pronosticos.filter((p) => p.acierto_1x2).length
  const porcentajeAcierto1X2 = totalPronosticos > 0 
    ? ((partidosAcertados1X2 / totalPronosticos) * 100).toFixed(1) 
    : "0.0"

  const partidosPleno = pronosticos.filter(
    (p) => p.acierto_1x2 && p.acierto_goles_local && p.acierto_goles_visitante
  ).length

  const mejorRacha = pronosticos.length > 0 
    ? Math.max(...pronosticos.map((p) => p.puntos_obtenidos || 0))
    : 0

  const puntosTotales = profile?.puntos_totales || 0
  const partidosPronosticados = profile?.partidos_pronosticados || 0

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Mis Estadísticas</h1>
        <p className="text-muted-foreground">
          Analiza tu rendimiento y sigue tu progreso en KickPorra
        </p>
      </div>

      {/* Estadísticas Principales */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard
          title="Puntos Totales"
          value={puntosTotales.toLocaleString()}
          description={`${partidosPronosticados} partidos pronosticados`}
          icon="trophy"
        />
        <StatsCard
          title="Promedio"
          value={`${promedio} pts`}
          description="Puntos por partido"
          icon="trending"
        />
        <StatsCard
          title="Mejor Puntuación"
          value={mejorRacha}
          description="Puntos en un solo partido"
          icon="target"
        />
      </div>

      {/* Estadísticas Detalladas */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Porcentaje de Aciertos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Precisión de Pronósticos
            </CardTitle>
            <CardDescription>Efectividad en tus predicciones</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Aciertos 1X2</span>
                <span className="font-semibold">{partidosAcertados1X2} / {totalPronosticos}</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{ width: `${porcentajeAcierto1X2}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {porcentajeAcierto1X2}% de acierto en resultados (1X2)
              </p>
            </div>

            <div className="pt-4 border-t space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Partidos con Pleno</span>
                <span className="font-bold text-lg">{partidosPleno}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Total Pronósticos</span>
                <span className="font-bold">{totalPronosticos}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resumen por Tipo de Acierto */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Desglose de Aciertos
            </CardTitle>
            <CardDescription>Tipos de aciertos conseguidos</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {totalPronosticos === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>Aún no has hecho pronósticos</p>
                <p className="text-sm mt-2">Ve a la sección de Pronósticos para empezar</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="text-sm">Aciertos 1X2</span>
                  <span className="font-bold">
                    {pronosticos.filter((p) => p.acierto_1x2).length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="text-sm">Goles Local Exactos</span>
                  <span className="font-bold">
                    {pronosticos.filter((p) => p.acierto_goles_local).length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="text-sm">Goles Visitante Exactos</span>
                  <span className="font-bold">
                    {pronosticos.filter((p) => p.acierto_goles_visitante).length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="text-sm">Diferencias Exactas</span>
                  <span className="font-bold">
                    {pronosticos.filter((p) => p.acierto_diferencia).length}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Estadísticas por Liga */}
      {ligas && ligas.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Rendimiento por Liga
            </CardTitle>
            <CardDescription>Tu desempeño en cada liga</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {ligas.map((liga) => {
                const pronosticosLiga = pronosticos.filter((p) => p.liga_id === liga.id)
                const puntosLiga = pronosticosLiga.reduce((sum, p) => sum + (p.puntos_obtenidos || 0), 0)
                const promedioLiga = pronosticosLiga.length > 0 
                  ? (puntosLiga / pronosticosLiga.length).toFixed(1) 
                  : "0.0"

                return (
                  <div key={liga.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-semibold">{liga.nombre}</p>
                      <p className="text-sm text-muted-foreground">
                        {pronosticosLiga.length} pronósticos
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">{puntosLiga} pts</p>
                      <p className="text-xs text-muted-foreground">Prom: {promedioLiga} pts</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Estado Vacío */}
      {totalPronosticos === 0 && (
        <EmptyState
          icon={TrendingUp}
          title="Aún no tienes estadísticas"
          description="Haz tu primer pronóstico para empezar a ver tus estadísticas y seguimiento de progreso."
        />
      )}
    </div>
  )
}
