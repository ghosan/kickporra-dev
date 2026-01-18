"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuthStore } from "@/store/useAuthStore"
import { useClasificacion } from "@/hooks/useClasificacion"
import { useLigaPrincipal } from "@/hooks/useLigas"
import { TablaClasificacion } from "@/components/clasificacion/TablaClasificacion"
import { FiltrosClasificacion } from "@/components/clasificacion/FiltrosClasificacion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Trophy, Medal, Award } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { InfoIcon } from "lucide-react"

function ClasificacionContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, isLoading: authLoading, isInitialized, initialize } = useAuthStore()
  const { liga, isLoading: ligaLoading } = useLigaPrincipal()

  // Detectar modo demo
  const isDemoMode = typeof window !== 'undefined' && 
                     (process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ||
                      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
                      process.env.NEXT_PUBLIC_SUPABASE_URL === 'tu_url_de_supabase')

  // Obtener ligaId de la URL o usar la principal
  const ligaIdFromUrl = searchParams?.get("liga")
  const [ligaIdSeleccionada, setLigaIdSeleccionada] = useState<string | undefined>()

  const { clasificacion, isLoading: clasificacionLoading } = useClasificacion({
    ligaId: ligaIdSeleccionada,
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

  // Establecer liga seleccionada
  useEffect(() => {
    if (ligaIdFromUrl) {
      setLigaIdSeleccionada(ligaIdFromUrl)
    } else if (liga && !ligaIdSeleccionada) {
      setLigaIdSeleccionada(liga.id)
    }
  }, [ligaIdFromUrl, liga, ligaIdSeleccionada])

  if (authLoading || (!isDemoMode && !isInitialized)) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-96" />
      </div>
    )
  }

  if (!isDemoMode && !user) {
    return null
  }

  const top3 = clasificacion.slice(0, 3)
  const nombreLiga = liga?.nombre || "Tu Liga"

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Clasificación</h1>
        <p className="text-muted-foreground">
          Ver el ranking de tu liga y compite por el primer puesto
        </p>
      </div>

      {/* Filtros */}
      {!isDemoMode && (
        <FiltrosClasificacion
          ligaIdSeleccionada={ligaIdSeleccionada}
          onLigaChange={setLigaIdSeleccionada}
        />
      )}

      {/* Top 3 Podio */}
      {top3.length >= 3 && (
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {/* 2do lugar */}
          <Card className="order-1 md:order-2">
            <CardHeader className="text-center pb-2">
              <Medal className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <CardTitle className="text-lg">2º Lugar</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="font-bold text-lg mb-1">
                {top3[1]?.usuario?.nombre || top3[1]?.usuario?.alias || "Usuario"}
              </p>
              <p className="text-2xl font-bold text-primary">{top3[1]?.puntos.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {top3[1]?.promedio.toFixed(1)} pts/partido
              </p>
            </CardContent>
          </Card>

          {/* 1er lugar */}
          <Card className="order-2 md:order-1 border-yellow-500 border-2 bg-yellow-50 dark:bg-yellow-900/20">
            <CardHeader className="text-center pb-2">
              <Trophy className="h-10 w-10 text-yellow-500 mx-auto mb-2" />
              <CardTitle className="text-lg">1º Lugar 🏆</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="font-bold text-xl mb-1">
                {top3[0]?.usuario?.nombre || top3[0]?.usuario?.alias || "Usuario"}
              </p>
              <p className="text-3xl font-bold text-primary">{top3[0]?.puntos.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {top3[0]?.promedio.toFixed(1)} pts/partido
              </p>
            </CardContent>
          </Card>

          {/* 3er lugar */}
          <Card className="order-3 md:order-3">
            <CardHeader className="text-center pb-2">
              <Award className="h-8 w-8 text-amber-600 mx-auto mb-2" />
              <CardTitle className="text-lg">3º Lugar</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="font-bold text-lg mb-1">
                {top3[2]?.usuario?.nombre || top3[2]?.usuario?.alias || "Usuario"}
              </p>
              <p className="text-2xl font-bold text-primary">{top3[2]?.puntos.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {top3[2]?.promedio.toFixed(1)} pts/partido
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tabla Completa */}
      {!ligaIdSeleccionada && !isDemoMode ? (
        <Alert>
          <InfoIcon className="h-4 w-4" />
          <AlertDescription>
            Selecciona una liga para ver su clasificación
          </AlertDescription>
        </Alert>
      ) : isDemoMode ? (
        <Alert>
          <InfoIcon className="h-4 w-4" />
          <AlertDescription>
            En modo demo, las clasificaciones no están disponibles. Configura Supabase para usar esta funcionalidad.
          </AlertDescription>
        </Alert>
      ) : (
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-semibold mb-1">Clasificación Completa - {nombreLiga}</h2>
            <p className="text-sm text-muted-foreground">
              {clasificacion.length} {clasificacion.length === 1 ? "participante" : "participantes"}
            </p>
          </div>
          <TablaClasificacion
            clasificacion={clasificacion}
            isLoading={clasificacionLoading || ligaLoading}
            currentUserId={user?.id}
          />
        </div>
      )}
    </div>
  )
}

export default function ClasificacionPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <ClasificacionContent />
    </Suspense>
  )
}
