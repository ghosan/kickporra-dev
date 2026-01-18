"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createLigaSchema } from "@/lib/validations"
import { useAuthStore } from "@/store/useAuthStore"
import { createClient } from "@/lib/supabase/client"
import { Loader2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

type CrearLigaFormData = {
  nombre: string
  descripcion?: string
}

interface CrearLigaModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  competitionId?: string
}

export function CrearLigaModal({ open, onOpenChange, competitionId }: CrearLigaModalProps) {
  const router = useRouter()
  const { user } = useAuthStore()
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CrearLigaFormData>({
    resolver: zodResolver(createLigaSchema),
    defaultValues: {
      descripcion: "",
    },
  })

  const onSubmit = async (data: CrearLigaFormData) => {
    if (!user) {
      toast({
        title: "Error",
        description: "Debes estar autenticado para crear una liga",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      const supabase = createClient()

      // Obtener la competición activa (si no se proporciona)
      let compId = competitionId
      if (!compId) {
        const { data: competitions } = await supabase
          .from("competitions")
          .select("id")
          .eq("estado", "activa")
          .single()

        if (!competitions) {
          throw new Error("No hay competiciones activas")
        }
        compId = competitions.id
      }

      // Generar código único (en producción esto debería hacerse en el servidor)
      const codigo = generateLigaCode()

      // Crear la liga
      const { data: liga, error } = await supabase
        .from("ligas")
        .insert({
          nombre: data.nombre,
          descripcion: data.descripcion || null,
          codigo,
          competition_id: compId,
          creador_id: user.id,
          es_publica: false,
          max_miembros: 100,
        })
        .select()
        .single()

      if (error) throw error

      // Añadir al usuario como miembro
      const { error: memberError } = await supabase.from("liga_members").insert({
        liga_id: liga.id,
        user_id: user.id,
        puntos_en_liga: 0,
        partidos_en_liga: 0,
      })

      if (memberError) throw memberError

      toast({
        title: "¡Liga creada!",
        description: `La liga "${data.nombre}" se ha creado correctamente`,
      })

      reset()
      onOpenChange(false)
      router.refresh()
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "No se pudo crear la liga",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Crear Nueva Liga</DialogTitle>
          <DialogDescription>
            Crea una liga privada para competir con tus amigos. Obtendrás un código único para compartir.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nombre">Nombre de la Liga *</Label>
            <Input
              id="nombre"
              placeholder="Ej: Liga de Amigos"
              {...register("nombre")}
              disabled={isLoading}
            />
            {errors.nombre && (
              <p className="text-sm text-destructive">{errors.nombre.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción (opcional)</Label>
            <Textarea
              id="descripcion"
              placeholder="Describe tu liga..."
              rows={3}
              {...register("descripcion")}
              disabled={isLoading}
            />
            {errors.descripcion && (
              <p className="text-sm text-destructive">{errors.descripcion.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creando...
                </>
              ) : (
                "Crear Liga"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// Función para generar código único de 6 caracteres
function generateLigaCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  let result = ""
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}
