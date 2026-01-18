// Constantes de la aplicación

export const APP_NAME = "KickPorra"
export const APP_DESCRIPTION = "Porras Deportivas - Predice y Gana"

// Niveles de usuario
export const NIVELES = {
  PRINCIPIANTE: 'Principiante',
  AFICIONADO: 'Aficionado',
  EXPERTO: 'Experto',
  MAESTRO: 'Maestro',
} as const

// Estados de partidos
export const ESTADOS_PARTIDO = {
  PENDIENTE: 'pendiente',
  EN_JUEGO: 'en_juego',
  FINALIZADO: 'finalizado',
  APLAZADO: 'aplazado',
} as const

// Tipos de notificación
export const TIPOS_NOTIFICACION = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
  RECORDATORIO: 'recordatorio',
} as const

// Sistema de puntos
export const PUNTOS = {
  ACIERTO_1X2: 48,
  ACIERTO_GOLES_LOCAL: 15,
  ACIERTO_GOLES_VISITANTE: 15,
  ACIERTO_DIFERENCIA: 12,
  MAXIMO_POR_PARTIDO: 90,
} as const
