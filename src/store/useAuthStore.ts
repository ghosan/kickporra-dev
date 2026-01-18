import { create } from 'zustand'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'

interface Profile {
  id: string
  email: string
  nombre: string | null
  alias: string | null
  avatar_url: string | null
  nivel: string
  puntos_totales: number
  partidos_pronosticados: number
  es_admin: boolean
}

interface AuthState {
  user: User | null
  profile: Profile | null
  isLoading: boolean
  isInitialized: boolean
  
  // Actions
  initialize: () => Promise<void>
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>
  signUp: (email: string, password: string, nombre: string) => Promise<{ error: Error | null }>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<{ error: Error | null }>
  updateProfile: (data: Partial<Profile>) => Promise<{ error: Error | null }>
  refreshProfile: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  isLoading: false,
  isInitialized: false,

  initialize: async () => {
    const supabase = createClient()
    
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single()
        
        set({ user, profile, isLoading: false, isInitialized: true })
      } else {
        set({ user: null, profile: null, isLoading: false, isInitialized: true })
      }

      // Escuchar cambios de auth
      supabase.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single()
          
          set({ user: session.user, profile })
        } else if (event === 'SIGNED_OUT') {
          set({ user: null, profile: null })
        }
      })
    } catch (error) {
      console.error('Error initializing auth:', error)
      set({ isLoading: false, isInitialized: true })
    }
  },

  signIn: async (email, password) => {
    const supabase = createClient()
    set({ isLoading: true })
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    
    set({ isLoading: false })
    return { error }
  },

  signUp: async (email, password, nombre) => {
    const supabase = createClient()
    set({ isLoading: true })
    
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { nombre },
      },
    })
    
    set({ isLoading: false })
    return { error }
  },

  signOut: async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    set({ user: null, profile: null })
  },

  resetPassword: async (email) => {
    const supabase = createClient()
    
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    
    return { error }
  },

  updateProfile: async (data) => {
    const supabase = createClient()
    const { user } = get()
    
    if (!user) return { error: new Error('No user logged in') }
    
    const { error } = await supabase
      .from('profiles')
      .update(data)
      .eq('id', user.id)
    
    if (!error) {
      await get().refreshProfile()
    }
    
    return { error }
  },

  refreshProfile: async () => {
    const supabase = createClient()
    const { user } = get()
    
    if (!user) return
    
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()
    
    if (profile) {
      set({ profile })
    }
  },
}))
