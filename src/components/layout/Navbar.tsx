"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/store/useAuthStore"
import { useEffect } from "react"
import { Bell, Trophy, User, LogOut, Menu } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function Navbar() {
  const pathname = usePathname()
  const { user, profile, isLoading, isInitialized, initialize, signOut } = useAuthStore()

  // Detectar modo demo (sin Supabase configurado)
  const isDemoMode = typeof window !== 'undefined' && 
                     (!process.env.NEXT_PUBLIC_SUPABASE_URL || 
                      process.env.NEXT_PUBLIC_SUPABASE_URL === 'tu_url_de_supabase')

  useEffect(() => {
    // Solo inicializar auth si no estamos en modo demo
    if (!isInitialized && !isDemoMode) {
      initialize()
    }
  }, [isInitialized, initialize, isDemoMode])

  const handleSignOut = async () => {
    await signOut()
    window.location.href = "/"
  }

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Trophy className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">KickPorra</span>
          </Link>

          {/* Navigation Links */}
          {(user || isDemoMode) && (
            <div className="hidden md:flex items-center space-x-6">
              <Link
                href="/dashboard"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === "/dashboard" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/pronosticos"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === "/pronosticos" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Pronósticos
              </Link>
              <Link
                href="/clasificacion"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === "/clasificacion" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Clasificación
              </Link>
              <Link
                href="/mis-ligas"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === "/mis-ligas" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Mis Ligas
              </Link>
            </div>
          )}

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {!isDemoMode && isLoading ? (
              <div className="h-8 w-8 animate-pulse rounded-full bg-muted" />
            ) : (user || isDemoMode) ? (
              <>
                {profile?.es_admin && !isDemoMode && (
                  <Link href="/admin">
                    <Button variant="outline" size="sm">
                      Admin
                    </Button>
                  </Link>
                )}
                {!isDemoMode && (
                  <Button variant="ghost" size="icon">
                    <Bell className="h-5 w-5" />
                  </Button>
                )}
                {user && !isDemoMode ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>
                            {profile?.nombre?.[0]?.toUpperCase() || profile?.alias?.[0]?.toUpperCase() || "U"}
                          </AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end">
                      <div className="flex items-center justify-start gap-2 p-2">
                        <div className="flex flex-col space-y-1 leading-none">
                          {profile?.nombre && <p className="font-medium">{profile.nombre}</p>}
                          {profile?.email && (
                            <p className="w-[200px] truncate text-sm text-muted-foreground">
                              {profile.email}
                            </p>
                          )}
                        </div>
                      </div>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/perfil">
                          <User className="mr-2 h-4 w-4" />
                          Perfil
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleSignOut}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Cerrar Sesión
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : isDemoMode ? (
                  <div className="text-xs text-muted-foreground px-2">
                    Modo Demo
                  </div>
                ) : null}
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Iniciar Sesión
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Registrarse</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
