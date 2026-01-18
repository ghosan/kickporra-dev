import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  // Verificar que las variables de entorno estén configuradas
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // MODO DEMO: Si Supabase no está configurado O si DEMO_MODE está activado
  const forceDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'
  const isDemoMode = forceDemoMode || !supabaseUrl || !supabaseAnonKey || supabaseUrl === 'tu_url_de_supabase' || supabaseAnonKey === 'tu_anon_key_de_supabase'
  
  if (isDemoMode) {
    // En modo demo, permitir acceso a TODAS las rutas sin autenticación
    // Esto permite probar la aplicación sin necesidad de configurar Supabase
    return response
  }

  const supabase = createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: '',
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value: '',
            ...options,
          })
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  // Rutas públicas que NO requieren autenticación
  const publicRoutes = ['/', '/login', '/register', '/forgot-password']
  const isPublicRoute = publicRoutes.includes(request.nextUrl.pathname)

  // Rutas protegidas que requieren autenticación
  const protectedRoutes = ['/dashboard', '/pronosticos', '/clasificacion', '/mis-ligas', '/estadisticas', '/perfil', '/admin']
  const isProtectedRoute = protectedRoutes.some(route => request.nextUrl.pathname.startsWith(route))

  // Rutas de auth (login, register) - redirigir si ya está logueado
  const authRoutes = ['/login', '/register', '/forgot-password']
  const isAuthRoute = authRoutes.some(route => request.nextUrl.pathname.startsWith(route))

  // Rutas de admin
  const isAdminRoute = request.nextUrl.pathname.startsWith('/admin')

  // Permitir acceso a rutas públicas sin autenticación
  if (isPublicRoute) {
    // Si ya está autenticado y está en la landing, permitir acceso (o redirigir a dashboard si prefieres)
    // Por ahora, dejamos que acceda a la landing incluso si está autenticado
    return response
  }

  if (isProtectedRoute && !user) {
    // No autenticado intentando acceder a ruta protegida
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (isAuthRoute && user) {
    // Ya autenticado intentando acceder a login/register
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  if (isAdminRoute && user) {
    // Verificar si es admin
    const { data: profile } = await supabase
      .from('profiles')
      .select('es_admin')
      .eq('id', user.id)
      .single()

    if (!profile?.es_admin) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  }

  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
