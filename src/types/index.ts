// Tipos personalizados de la aplicación

export interface Profile {
  id: string
  email: string
  nombre: string | null
  alias: string | null
  avatar_url: string | null
  nivel: string
  puntos_totales: number
  partidos_pronosticados: number
  es_admin: boolean
  created_at?: string
  updated_at?: string
}

export interface Competition {
  id: string
  nombre: string
  nombre_corto: string | null
  temporada: string
  logo_url: string | null
  estado: 'activa' | 'futura' | 'finalizada'
  total_jornadas: number
  jornada_actual: number
  created_at?: string
  updated_at?: string
}

export interface Team {
  id: string
  nombre: string
  nombre_corto: string | null
  escudo_url: string | null
  competition_id: string
  created_at?: string
}

export interface Match {
  id: string
  competition_id: string
  jornada: number
  equipo_local_id: string
  equipo_visitante_id: string
  fecha_hora: string
  goles_local: number | null
  goles_visitante: number | null
  estado: 'pendiente' | 'en_juego' | 'finalizado' | 'aplazado'
  minuto: number | null
  created_at?: string
  updated_at?: string
  // Relaciones (populadas)
  equipo_local?: Team
  equipo_visitante?: Team
  competition?: Competition
}

export interface Liga {
  id: string
  nombre: string
  descripcion: string | null
  codigo: string
  competition_id: string
  creador_id: string
  es_publica: boolean
  max_miembros: number
  created_at?: string
  updated_at?: string
  // Relaciones
  creador?: Profile
  competition?: Competition
}

export interface LigaMember {
  id: string
  liga_id: string
  user_id: string
  puntos_en_liga: number
  partidos_en_liga: number
  posicion: number | null
  joined_at?: string
  // Relaciones
  liga?: Liga
  user?: Profile
}

export interface Prediction {
  id: string
  user_id: string
  match_id: string
  liga_id: string
  goles_local: number
  goles_visitante: number
  puntos_obtenidos: number
  acierto_1x2: boolean
  acierto_goles_local: boolean
  acierto_goles_visitante: boolean
  acierto_diferencia: boolean
  created_at?: string
  updated_at?: string
  // Relaciones
  user?: Profile
  match?: Match
  liga?: Liga
}

export interface News {
  id: string
  titulo: string
  contenido: string
  imagen_url: string | null
  competition_id: string | null
  autor_id: string | null
  publicado: boolean
  created_at?: string
  updated_at?: string
  // Relaciones
  autor?: Profile
  competition?: Competition
}

export interface Notification {
  id: string
  user_id: string
  tipo: 'info' | 'success' | 'warning' | 'error' | 'recordatorio'
  titulo: string
  mensaje: string
  leida: boolean
  link: string | null
  created_at?: string
}

// Clasificación
export interface ClasificacionEntry {
  posicion: number
  user_id: string
  usuario: Profile
  puntos: number
  partidos: number
  promedio: number
  tendencia?: 'up' | 'down' | 'equal'
}
