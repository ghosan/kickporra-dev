"use client"

import { useState, useEffect } from "react"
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
import { joinLigaSchema } from "@/lib/validations"
import { useAuthStore } from "@/store/useAuthStore"
import { createClient } from "@/lib/supabase/client"
import { Loader2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

type UnirseLigaFormData = {
  codigo: string
}

interface UnirseLigaModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  codigoPrellenado?: string
}

export function UnirseLigaModal({ open, onOpenChange, codigoPrellenado = "" }: UnirseLigaModalProps) {
  const router = useRouter()
  const { user } = useAuthStore()
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<UnirseLigaFormData>({
    resolver: zodResolver(joinLigaSchema),
    defaultValues: {
      codigo: codigoPrellenado.toUpperCase(),
    },
  })

  // Prellenar código si se proporciona
  useEffect(() => {
    if (codigoPrellenado && open) {
      setValue("codigo", codigoPrellenado.toUpperCase())
    }
  }, [codigoPrellenado, open, setValue])

  const onSubmit = async (data: UnirseLigaFormData) => {
    if (!user) {
      toast({
        title: "Error",
        description: "Debes estar autenticado para unirte a una liga",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      const supabase = createClient()
      const codigo = data.codigo.toUpperCase().trim()

      // Buscar la liga por código
      const { data: liga, error: ligaError } = await supabase
        .from("ligas")
        .select("*")
        .eq("codigo", codigo)
        .single()

      if (ligaError || !liga) {
        throw new Error("Código de liga no válido")
      }

      // Verificar si el usuario ya es miembro
      const { data: existingMember } = await supabase
        .from("liga_members")
        .select("id")
        .eq("liga_id", liga.id)
        .eq("user_id", user.id)
        .single()

      if (existingMember) {
        throw new Error("Ya estás en esta liga")
      }

      // Verificar si la liga está llena
      const { data: members } = await supabase
        .from("liga_members")
        .select("id")
        .eq("liga_id", liga.id)

      if (members && members.length >= liga.max_miembros) {
        throw new Error("Esta liga está llena")
      }

      // Unirse a la liga
      const { error: memberError } = await supabase.from("liga_members").insert({
        liga_id: liga.id,
        user_id: user.id,
        puntos_en_liga: 0,
        partidos_en_liga: 0,
      })

      if (memberError) throw memberError

      toast({
        title: "¡Te uniste a la liga!",
        description: `Te has unido a la liga "${liga.nombre}"`,
      })

      reset()
      onOpenChange(false)
      router.refresh()
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "No se pudo unir a la liga",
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
          <DialogTitle>Unirse a una Liga</DialogTitle>
          <DialogDescription>
            Introduce el código de 6 caracteres de la liga a la que quieres unirte
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="codigo">Código de la Liga</Label>
            <Input
              id="codigo"
              placeholder="ABC123"
              maxLength={6}
              className="font-mono text-center text-lg uppercase"
              {...register("codigo", {
                onChange: (e) => {
                  // Convertir a mayúsculas automáticamente
                  const value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "")
                  setValue("codigo", value)
                },
              })}
              disabled={isLoading}
            />
            {errors.codigo && (
              <p className="text-sm text-destructive">{errors.codigo.message}</p>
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
                  Uniéndose...
                </>
              ) : (
                "Unirse"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
