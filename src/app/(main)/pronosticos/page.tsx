"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/useAuthStore"
import { usePartidos } from "@/hooks/usePartidos"
import { useLigaPrincipal } from "@/hooks/useLigas"
import { PronosticoCard } from "@/components/pronosticos/PronosticoCard"
import { JornadaSelector } from "@/components/pronosticos/JornadaSelector"
import { LigaSelector } from "@/components/pronosticos/LigaSelector"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { InfoIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PronosticosPage() {
  const router = useRouter()
  const { user, isLoading: authLoading, isInitialized, initialize } = useAuthStore()
  const { liga, isLoading: ligaLoading } = useLigaPrincipal()

  // Detectar modo demo
  const isDemoMode = typeof window !== 'undefined' && 
                     (process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ||
                      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
                      process.env.NEXT_PUBLIC_SUPABASE_URL === 'tu_url_de_supabase')

  const [ligaIdSeleccionada, setLigaIdSeleccionada] = useState<string | undefined>()
  const [jornadaSeleccionada, setJornadaSeleccionada] = useState(1)

  // Cargar partidos de la jornada seleccionada
  const { partidos, isLoading: partidosLoading } = usePartidos({
    jornada: jornadaSeleccionada,
  })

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

  // Cuando se carga la liga principal, seleccionarla por defecto
  useEffect(() => {
    if (liga && !ligaIdSeleccionada) {
      setLigaIdSeleccionada(liga.id)
    }
  }, [liga, ligaIdSeleccionada])

  if (authLoading || (!isDemoMode && !isInitialized)) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      </div>
    )
  }

  if (!isDemoMode && !user) {
    return null
  }

  // Si no hay liga seleccionada, no podemos mostrar partidos
  if (!ligaIdSeleccionada && !isDemoMode) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Mis Pronósticos</h1>
          <p className="text-muted-foreground">
            Selecciona una liga para ver y hacer pronósticos
          </p>
        </div>
        <Alert>
          <InfoIcon className="h-4 w-4" />
          <AlertDescription>
            Necesitas estar en una liga para hacer pronósticos.{" "}
            <Button variant="link" className="p-0 h-auto" asChild>
              <a href="/mis-ligas">Únete a una liga aquí</a>
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  // En modo demo, usar una ligaId ficticia
  const ligaIdParaUsar = ligaIdSeleccionada || (isDemoMode ? "demo-liga-id" : "")

  const totalJornadas = 38 // Por defecto La Liga tiene 38 jornadas
  const jornadaActual = 1 // Por ahora asumimos jornada 1

  const partidosPronosticados = partidos.length // TODO: contar los que tienen pronóstico del usuario
  const porcentajeCompletado = partidos.length > 0 ? (partidosPronosticados / partidos.length) * 100 : 0

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Mis Pronósticos</h1>
        <p className="text-muted-foreground">
          Predice los resultados de los partidos y gana puntos
        </p>
      </div>

      {/* Selectores */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <LigaSelector
          ligaIdSeleccionada={ligaIdSeleccionada}
          onLigaChange={setLigaIdSeleccionada}
        />
        <JornadaSelector
          jornadaActual={jornadaActual}
          jornadaSeleccionada={jornadaSeleccionada}
          totalJornadas={totalJornadas}
          onJornadaChange={setJornadaSeleccionada}
        />
      </div>

      {/* Progreso */}
      {partidos.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Progreso de la Jornada {jornadaSeleccionada}</CardTitle>
            <CardDescription>
              {partidosPronosticados} de {partidos.length} partidos pronosticados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full bg-secondary rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${porcentajeCompletado}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {porcentajeCompletado.toFixed(0)}% completado
            </p>
          </CardContent>
        </Card>
      )}

      {/* Lista de Partidos */}
      {partidosLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      ) : partidos.length === 0 ? (
        <Alert>
          <InfoIcon className="h-4 w-4" />
          <AlertDescription>
            No hay partidos disponibles para la jornada {jornadaSeleccionada}.
          </AlertDescription>
        </Alert>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {partidos.map((partido) => (
            <PronosticoCard
              key={partido.id}
              match={partido}
              ligaId={ligaIdParaUsar}
            />
          ))}
        </div>
      )}
    </div>
  )
}
