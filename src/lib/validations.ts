import { z } from "zod"

// Validaciones de autenticación
export const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
})

export const registerSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
  confirmPassword: z.string(),
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
})

export const forgotPasswordSchema = z.object({
  email: z.string().email("Email inválido"),
})

// Validaciones de perfil
export const profileSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres").max(50),
  alias: z.string().min(2, "El alias debe tener al menos 2 caracteres").max(30).optional().nullable(),
})

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "La contraseña actual es requerida"),
  newPassword: z.string().min(6, "La nueva contraseña debe tener al menos 6 caracteres"),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
})

// Validaciones de pronósticos
export const predictionSchema = z.object({
  goles_local: z.number().min(0).max(99).int(),
  goles_visitante: z.number().min(0).max(99).int(),
})

// Validaciones de ligas
export const createLigaSchema = z.object({
  nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres").max(50),
  descripcion: z.string().max(200).optional(),
})

export const joinLigaSchema = z.object({
  codigo: z.string().length(6, "El código debe tener 6 caracteres"),
})
