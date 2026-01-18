"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useAuthStore } from "@/store/useAuthStore"
import { profileSchema, changePasswordSchema } from "@/lib/validations"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, User, Lock, Trophy, CheckCircle2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { Separator } from "@/components/ui/separator"

type ProfileFormData = {
  nombre: string
  alias?: string | null
}

type PasswordFormData = {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export default function PerfilPage() {
  const router = useRouter()
  const { user, profile, isLoading: authLoading, isInitialized, initialize, updateProfile } = useAuthStore()
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)

  const profileForm = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      nombre: profile?.nombre || "",
      alias: profile?.alias || "",
    },
  })

  const passwordForm = useForm<PasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
  })

  useEffect(() => {
    setIsDemoMode(
      typeof window !== 'undefined' &&
      (process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ||
       !process.env.NEXT_PUBLIC_SUPABASE_URL ||
       process.env.NEXT_PUBLIC_SUPABASE_URL === 'tu_url_de_supabase')
    )

    if (!isInitialized && !isDemoMode) {
      initialize()
    }
  }, [isInitialized, initialize, isDemoMode])

  useEffect(() => {
    if (profile) {
      profileForm.reset({
        nombre: profile.nombre || "",
        alias: profile.alias || "",
      })
    }
  }, [profile, profileForm])

  useEffect(() => {
    if (!isDemoMode && isInitialized && !authLoading && !user) {
      router.push("/login")
    }
  }, [user, authLoading, isInitialized, router, isDemoMode])

  const onProfileSubmit = async (data: ProfileFormData) => {
    setIsSaving(true)
    const { error } = await updateProfile({
      nombre: data.nombre,
      alias: data.alias || null,
    })

    if (error) {
      toast({
        title: "Error",
        description: error.message || "No se pudo actualizar el perfil",
        variant: "destructive",
      })
    } else {
      toast({
        title: "Perfil actualizado",
        description: "Tus datos se han actualizado correctamente",
      })
    }
    setIsSaving(false)
  }

  const onPasswordSubmit = async (data: PasswordFormData) => {
    setIsChangingPassword(true)
    const supabase = createClient()

    try {
      // Verificar contraseña actual
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: user?.email || "",
        password: data.currentPassword,
      })

      if (verifyError) {
        throw new Error("La contraseña actual es incorrecta")
      }

      // Actualizar contraseña
      const { error: updateError } = await supabase.auth.updateUser({
        password: data.newPassword,
      })

      if (updateError) throw updateError

      toast({
        title: "Contraseña actualizada",
        description: "Tu contraseña se ha cambiado correctamente",
      })

      passwordForm.reset()
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "No se pudo cambiar la contraseña",
        variant: "destructive",
      })
    } finally {
      setIsChangingPassword(false)
    }
  }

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

  const iniciales = (profile?.nombre?.[0] || profile?.alias?.[0] || "U").toUpperCase()

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Mi Perfil</h1>
        <p className="text-muted-foreground">Gestiona tu información personal y configuración</p>
      </div>

      {/* Información del Perfil */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-xl">{iniciales}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle>{profile?.nombre || "Usuario"}</CardTitle>
              <CardDescription>{profile?.email}</CardDescription>
              {profile?.alias && (
                <p className="text-sm text-muted-foreground mt-1">@{profile.alias}</p>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Puntos Totales</p>
              <p className="text-2xl font-bold">{profile?.puntos_totales.toLocaleString() || 0}</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Partidos Pronosticados</p>
              <p className="text-2xl font-bold">{profile?.partidos_pronosticados || 0}</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Nivel</p>
              <p className="text-2xl font-bold">{profile?.nivel || "Principiante"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs de Configuración */}
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList>
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Datos Personales
          </TabsTrigger>
          <TabsTrigger value="password" className="flex items-center gap-2">
            <Lock className="h-4 w-4" />
            Contraseña
          </TabsTrigger>
        </TabsList>

        {/* Tab: Datos Personales */}
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Datos Personales</CardTitle>
              <CardDescription>Actualiza tu nombre y alias</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre *</Label>
                  <Input
                    id="nombre"
                    {...profileForm.register("nombre")}
                    disabled={isSaving || isDemoMode}
                  />
                  {profileForm.formState.errors.nombre && (
                    <p className="text-sm text-destructive">
                      {profileForm.formState.errors.nombre.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="alias">Alias (opcional)</Label>
                  <Input
                    id="alias"
                    placeholder="@tu_alias"
                    {...profileForm.register("alias")}
                    disabled={isSaving || isDemoMode}
                  />
                  {profileForm.formState.errors.alias && (
                    <p className="text-sm text-destructive">
                      {profileForm.formState.errors.alias.message}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Tu alias será visible para otros usuarios
                  </p>
                </div>

                {isDemoMode && (
                  <Alert>
                    <AlertDescription>
                      En modo demo no se pueden guardar cambios
                    </AlertDescription>
                  </Alert>
                )}

                <Button type="submit" disabled={isSaving || isDemoMode}>
                  {isSaving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Guardando...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Guardar Cambios
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab: Contraseña */}
        <TabsContent value="password">
          <Card>
            <CardHeader>
              <CardTitle>Cambiar Contraseña</CardTitle>
              <CardDescription>Actualiza tu contraseña para mantener tu cuenta segura</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Contraseña Actual *</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    {...passwordForm.register("currentPassword")}
                    disabled={isChangingPassword || isDemoMode}
                  />
                  {passwordForm.formState.errors.currentPassword && (
                    <p className="text-sm text-destructive">
                      {passwordForm.formState.errors.currentPassword.message}
                    </p>
                  )}
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label htmlFor="newPassword">Nueva Contraseña *</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    {...passwordForm.register("newPassword")}
                    disabled={isChangingPassword || isDemoMode}
                  />
                  {passwordForm.formState.errors.newPassword && (
                    <p className="text-sm text-destructive">
                      {passwordForm.formState.errors.newPassword.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmar Nueva Contraseña *</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    {...passwordForm.register("confirmPassword")}
                    disabled={isChangingPassword || isDemoMode}
                  />
                  {passwordForm.formState.errors.confirmPassword && (
                    <p className="text-sm text-destructive">
                      {passwordForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                {isDemoMode && (
                  <Alert>
                    <AlertDescription>
                      En modo demo no se puede cambiar la contraseña
                    </AlertDescription>
                  </Alert>
                )}

                <Button type="submit" disabled={isChangingPassword || isDemoMode}>
                  {isChangingPassword ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Cambiando...
                    </>
                  ) : (
                    <>
                      <Lock className="mr-2 h-4 w-4" />
                      Cambiar Contraseña
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
