import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            KickPorra
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Predice resultados de partidos de fútbol y compite con tus amigos en ligas privadas. 
            Gana puntos por cada acierto y demuestra quién es el mejor pronosticador.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="text-lg px-8">
                Crear Cuenta Gratis
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Iniciar Sesión
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">🏆 Sistema de Puntos</CardTitle>
              <CardDescription>
                Gana hasta 90 puntos por partido según tus aciertos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Acierto 1X2: 48 puntos</li>
                <li>✓ Goles exactos: 15 puntos cada uno</li>
                <li>✓ Diferencia de goles: 12 puntos</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">👥 Ligas Privadas</CardTitle>
              <CardDescription>
                Crea tu liga o únete con un código único
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Crea ligas ilimitadas</li>
                <li>✓ Compite con amigos</li>
                <li>✓ Clasificaciones en tiempo real</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">⚽ Pronósticos</CardTitle>
              <CardDescription>
                Predice resultados antes de cada partido
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Pronósticos por jornada</li>
                <li>✓ Bloqueo automático al inicio</li>
                <li>✓ Historial completo</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center bg-primary/10 rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">¿Listo para competir?</h2>
          <p className="text-muted-foreground mb-6">
            Únete a miles de usuarios que ya están jugando
          </p>
          <Link href="/register">
            <Button size="lg" className="text-lg px-8">
              Empezar Ahora - Es Gratis
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
