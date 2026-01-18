"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Trophy, Target, TrendingUp, Award, Users, HelpCircle } from "lucide-react"
import { PUNTOS } from "@/lib/constants"

export default function ReglasPage() {
  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Reglas del Juego</h1>
        <p className="text-muted-foreground">
          Aprende cómo funciona KickPorra y cómo ganar puntos
        </p>
      </div>

      {/* Sistema de Puntos */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-600" />
            <CardTitle>Sistema de Puntos</CardTitle>
          </div>
          <CardDescription>
            Puedes ganar hasta {PUNTOS.MAXIMO_POR_PARTIDO} puntos por partido
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Acierto 1X2 */}
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-blue-600" />
                <span className="font-semibold">Acierto 1X2</span>
                <Badge variant="outline" className="ml-auto">
                  {PUNTOS.ACIERTO_1X2} pts
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Acertar si gana el local, empata, o gana el visitante
              </p>
            </div>

            {/* Acierto Goles Local */}
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Award className="h-4 w-4 text-green-600" />
                <span className="font-semibold">Goles Local Exactos</span>
                <Badge variant="outline" className="ml-auto">
                  {PUNTOS.ACIERTO_GOLES_LOCAL} pts
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Acertar los goles exactos del equipo local
              </p>
            </div>

            {/* Acierto Goles Visitante */}
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Award className="h-4 w-4 text-green-600" />
                <span className="font-semibold">Goles Visitante Exactos</span>
                <Badge variant="outline" className="ml-auto">
                  {PUNTOS.ACIERTO_GOLES_VISITANTE} pts
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Acertar los goles exactos del equipo visitante
              </p>
            </div>

            {/* Acierto Diferencia */}
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4 text-purple-600" />
                <span className="font-semibold">Diferencia de Goles</span>
                <Badge variant="outline" className="ml-auto">
                  {PUNTOS.ACIERTO_DIFERENCIA} pts
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Acertar la diferencia exacta entre goles local y visitante
              </p>
            </div>
          </div>

          {/* Ejemplo */}
          <div className="p-4 bg-muted rounded-lg">
            <p className="font-semibold mb-2">Ejemplo:</p>
            <div className="space-y-2 text-sm">
              <p>
                <strong>Tu pronóstico:</strong> Real Madrid 2 - 1 Barcelona
              </p>
              <p>
                <strong>Resultado real:</strong> Real Madrid 2 - 1 Barcelona
              </p>
              <Separator className="my-2" />
              <p className="text-green-600 font-medium">
                ✅ Pleno al 15! Ganaste {PUNTOS.MAXIMO_POR_PARTIDO} puntos
              </p>
              <ul className="list-disc list-inside ml-2 space-y-1 text-muted-foreground">
                <li>Acierto 1X2: +{PUNTOS.ACIERTO_1X2} puntos</li>
                <li>Goles local exactos: +{PUNTOS.ACIERTO_GOLES_LOCAL} puntos</li>
                <li>Goles visitante exactos: +{PUNTOS.ACIERTO_GOLES_VISITANTE} puntos</li>
                <li>Diferencia exacta: +{PUNTOS.ACIERTO_DIFERENCIA} puntos</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cómo Funcionan las Ligas */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            <CardTitle>Cómo Funcionan las Ligas</CardTitle>
          </div>
          <CardDescription>Competir con amigos en ligas privadas</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold">Crea o únete a una liga</p>
                <p className="text-sm text-muted-foreground">
                  Crea tu propia liga privada o únete a una existente con un código de 6 caracteres
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold">Haz tus pronósticos</p>
                <p className="text-sm text-muted-foreground">
                  Pronostica los resultados de los partidos antes de que empiecen
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold">Gana puntos</p>
                <p className="text-sm text-muted-foreground">
                  Cuando terminen los partidos, ganas puntos según tus aciertos
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold">Compite por el primer puesto</p>
                <p className="text-sm text-muted-foreground">
                  Ve cómo va la clasificación en tiempo real y lucha por ser el mejor
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Preguntas Frecuentes */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-indigo-600" />
            <CardTitle>Preguntas Frecuentes</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div>
              <p className="font-semibold mb-1">¿Cuándo puedo hacer un pronóstico?</p>
              <p className="text-sm text-muted-foreground">
                Puedes pronosticar en cualquier momento antes de que empiece el partido. 
                Una vez que el partido comience, no podrás modificar tu pronóstico.
              </p>
            </div>

            <Separator />

            <div>
              <p className="font-semibold mb-1">¿Puedo cambiar mi pronóstico?</p>
              <p className="text-sm text-muted-foreground">
                Sí, puedes modificar tu pronóstico las veces que quieras hasta que el partido empiece.
              </p>
            </div>

            <Separator />

            <div>
              <p className="font-semibold mb-1">¿Cómo se calculan los puntos?</p>
              <p className="text-sm text-muted-foreground">
                Los puntos se calculan automáticamente cuando se introducen los resultados del partido.
                Cada tipo de acierto suma puntos diferentes. El máximo son {PUNTOS.MAXIMO_POR_PARTIDO} puntos por partido.
              </p>
            </div>

            <Separator />

            <div>
              <p className="font-semibold mb-1">¿Puedo estar en varias ligas?</p>
              <p className="text-sm text-muted-foreground">
                Sí, puedes unirte a tantas ligas como quieras. Cada liga tiene su propia clasificación independiente.
              </p>
            </div>

            <Separator />

            <div>
              <p className="font-semibold mb-1">¿Cómo comparto mi liga con amigos?</p>
              <p className="text-sm text-muted-foreground">
                Cada liga tiene un código único de 6 caracteres. Comparte este código con tus amigos 
                para que se unan a tu liga.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
