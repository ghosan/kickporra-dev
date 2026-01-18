"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/useAuthStore"
import { useNoticias } from "@/hooks/useNoticias"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/shared/EmptyState"
import { Newspaper } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import type { News } from "@/types"

export default function NoticiasPage() {
  const router = useRouter()
  const { user, isLoading: authLoading, isInitialized, initialize } = useAuthStore()

  // Detectar modo demo
  const isDemoMode = typeof window !== 'undefined' && 
                     (process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ||
                      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
                      process.env.NEXT_PUBLIC_SUPABASE_URL === 'tu_url_de_supabase')

  const { noticias, isLoading } = useNoticias({ limit: 50 })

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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Noticias</h1>
        <p className="text-muted-foreground">
          Mantente al día con las últimas noticias y actualizaciones de KickPorra
        </p>
      </div>

      {/* Lista de Noticias */}
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-full mb-2" />
                <Skeleton className="h-4 w-24" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : !noticias || noticias.length === 0 ? (
        <EmptyState
          icon={Newspaper}
          title="No hay noticias disponibles"
          description="Aún no se han publicado noticias. Vuelve pronto para ver las últimas actualizaciones."
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {noticias.map((noticia) => (
            <Link key={noticia.id} href={`/noticias/${noticia.id}`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                {noticia.imagen_url && (
                  <div className="w-full h-48 bg-muted overflow-hidden rounded-t-lg relative">
                    <Image
                      src={noticia.imagen_url}
                      alt={noticia.titulo}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="line-clamp-2">{noticia.titulo}</CardTitle>
                  <CardDescription>
                    {noticia.created_at &&
                      format(new Date(noticia.created_at), "d MMM yyyy 'a las' HH:mm", {
                        locale: es,
                      })}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {noticia.contenido}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
