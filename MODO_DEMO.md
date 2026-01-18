# 🎭 Modo Demo - Guía de Activación

Para probar la aplicación **SIN necesidad de autenticación** (útil cuando aún no has configurado Supabase o quieres probar la interfaz):

## ✅ Activar Modo Demo

Añade esta variable a tu archivo `.env.local`:

```env
NEXT_PUBLIC_DEMO_MODE=true
```

Tu `.env.local` quedaría así:

```env
# Modo Demo (desactiva autenticación)
NEXT_PUBLIC_DEMO_MODE=true

# Supabase (pueden estar configuradas o no)
NEXT_PUBLIC_SUPABASE_URL=https://tu-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_key_aqui
```

## 🔄 Reiniciar Servidor

Después de añadir la variable, **reinicia el servidor de desarrollo**:

```bash
# Detén el servidor (Ctrl+C)
npm run dev
```

## ✨ Qué hace el Modo Demo

- ✅ Permite acceder a **TODAS las rutas** sin login
- ✅ Dashboard, Pronósticos, Clasificación, etc. accesibles
- ✅ Muestra un banner amarillo indicando "Modo Demo"
- ✅ Los componentes funcionan con datos vacíos/mock

## 🚫 Desactivar Modo Demo

Para volver a la autenticación normal:

1. Elimina o comenta la línea en `.env.local`:
   ```env
   # NEXT_PUBLIC_DEMO_MODE=true
   ```

2. O cambia el valor a `false`:
   ```env
   NEXT_PUBLIC_DEMO_MODE=false
   ```

3. Reinicia el servidor

## 📝 Nota

El modo demo solo afecta la **autenticación**. Si quieres probar funcionalidades completas, necesitarás:
- Configurar Supabase
- Crear las tablas en la base de datos
- Crear un usuario

Pero para **probar la UI y navegación**, el modo demo es perfecto.
