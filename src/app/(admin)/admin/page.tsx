"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/useAuthStore"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Calendar,
  Trophy,
  Users,
  Settings,
  Newspaper,
  Flag,
  PlayCircle,
  CheckCircle2,
} from "lucide-react"

export default function AdminPage() {
  const router = useRouter()
  const { user, profile, isLoading: authLoading, isInitialized, initialize } = useAuthStore()

  const isDemoMode = typeof window !== 'undefined' && 
                     (process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ||
                      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
                      process.env.NEXT_PUBLIC_SUPABASE_URL === 'tu_url_de_supabase')

  useEffect(() => {
    if (!isInitialized && !isDemoMode) {
      initialize()
    }
  }, [isInitialized, initialize, isDemoMode])

  useEffect(() => {
    // Solo redirigir si NO estamos en modo demo y no hay usuario
    if (!isDemoMode && isInitialized && !authLoading && !user) {
      router.push("/login")
    } else if (!isDemoMode && profile && !profile.es_admin) {
      // Si no es admin, redirigir al dashboard
      router.push("/dashboard")
    }
  }, [user, profile, authLoading, isInitialized, router, isDemoMode])

  if (authLoading || (!isDemoMode && !isInitialized)) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    )
  }

  if (!isDemoMode && (!user || !profile?.es_admin)) {
    return null
  }

  const adminModules = [
    {
      title: "Partidos",
      description: "Gestiona partidos, crea nuevos encuentros y programa jornadas",
      icon: Calendar,
      href: "/admin/partidos",
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      title: "Resultados",
      description: "Introduce resultados de partidos y actualiza marcadores",
      icon: PlayCircle,
      href: "/admin/resultados",
      color: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-900/20",
    },
    {
      title: "Competiciones",
      description: "Administra competiciones, temporadas y equipos",
      icon: Trophy,
      href: "/admin/competiciones",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
    },
    {
      title: "Usuarios",
      description: "Gestiona usuarios, permisos y roles de administración",
      icon: Users,
      href: "/admin/usuarios",
      color: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      title: "Ligas",
      description: "Administra ligas privadas y gestiona miembros",
      icon: Flag,
      href: "/admin/ligas",
      color: "text-red-600",
      bgColor: "bg-red-50 dark:bg-red-900/20",
    },
    {
      title: "Noticias",
      description: "Crea y gestiona noticias del sitio",
      icon: Newspaper,
      href: "/admin/noticias",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Panel de Administración</h1>
        <p className="text-muted-foreground">
          Bienvenido, {profile?.nombre || "Administrador"}. Gestiona todos los aspectos de la aplicación.
        </p>
      </div>

      {/* Modo Demo Alert */}
      {isDemoMode && (
        <div className="bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-400 dark:border-yellow-700 rounded-lg p-4">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            ⚠️ <strong>Modo Demo:</strong> La aplicación está funcionando sin Supabase. 
            Configura las variables de entorno para conectar con la base de datos.
          </p>
        </div>
      )}

      {/* Módulos de Administración */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {adminModules.map((module) => {
          const Icon = module.icon
          return (
            <Link key={module.href} href={module.href}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div className={`w-12 h-12 ${module.bgColor} rounded-lg flex items-center justify-center mb-2`}>
                    <Icon className={`h-6 w-6 ${module.color}`} />
                  </div>
                  <CardTitle>{module.title}</CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="w-full justify-start">
                    Acceder →
                  </Button>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Accesos Rápidos */}
      <Card>
        <CardHeader>
          <CardTitle>Accesos Rápidos</CardTitle>
          <CardDescription>Funciones más utilizadas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/partidos">
              <Button variant="outline" size="sm">
                <Calendar className="mr-2 h-4 w-4" />
                Nuevo Partido
              </Button>
            </Link>
            <Link href="/admin/resultados">
              <Button variant="outline" size="sm">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Introducir Resultados
              </Button>
            </Link>
            <Link href="/admin/noticias">
              <Button variant="outline" size="sm">
                <Newspaper className="mr-2 h-4 w-4" />
                Nueva Noticia
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                <Settings className="mr-2 h-4 w-4" />
                Volver al Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
