"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Newspaper } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import type { News as NewsType } from "@/types"

interface NoticiasRecientesProps {
  noticias?: NewsType[]
  isLoading?: boolean
}

export function NoticiasRecientes({ noticias = [], isLoading = false }: NoticiasRecientesProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Newspaper className="h-5 w-5" />
            Últimas Noticias
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          ))}
        </CardContent>
      </Card>
    )
  }

  if (!noticias || noticias.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Newspaper className="h-5 w-5" />
            Últimas Noticias
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-8">
            No hay noticias disponibles
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Newspaper className="h-5 w-5" />
          Últimas Noticias
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {noticias.slice(0, 3).map((noticia) => (
          <Link
            key={noticia.id}
            href={`/noticias/${noticia.id}`}
            className="block p-3 rounded-lg hover:bg-accent/50 transition-colors"
          >
            <h4 className="font-medium mb-1 line-clamp-2">{noticia.titulo}</h4>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
              {noticia.contenido}
            </p>
            <p className="text-xs text-muted-foreground">
              {noticia.created_at &&
                format(new Date(noticia.created_at), "d MMM yyyy", { locale: es })}
            </p>
          </Link>
        ))}
        <Link href="/noticias">
          <div className="pt-2 text-center">
            <span className="text-sm text-primary hover:underline">
              Ver todas las noticias →
            </span>
          </div>
        </Link>
      </CardContent>
    </Card>
  )
}
