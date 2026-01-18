# 🏆 SuperLiga - Porras Deportivas

Aplicación web de porras deportivas donde los usuarios predicen resultados de partidos de fútbol y compiten en ligas privadas.

## 🚀 Estado del Proyecto

### ✅ Completado (FASE 1 y 2)

- ✅ Proyecto Next.js 14 con TypeScript y Tailwind CSS
- ✅ Configuración de Supabase (clientes, middleware)
- ✅ Sistema de autenticación completo (login, registro, recuperación)
- ✅ Layouts básicos (auth, main, admin)
- ✅ Componentes UI con Shadcn/ui
- ✅ Store de estado global con Zustand
- ✅ Landing page
- ✅ Navbar y Footer responsive

### 📋 Próximos Pasos

1. **Configurar Supabase**
   - Crear cuenta en [supabase.com](https://supabase.com)
   - Crear un nuevo proyecto
   - Copiar la URL y ANON KEY
   - Ejecutar el script SQL (ver sección Base de Datos en el documento)

2. **Configurar Variables de Entorno**
   - Crear archivo `.env.local` en la raíz del proyecto:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

3. **Ejecutar el Proyecto**
   ```bash
   npm run dev
   ```

4. **Continuar Desarrollo (FASE 3)**
   - Dashboard del usuario
   - Sistema de pronósticos
   - Sistema de ligas
   - Clasificaciones
   - Panel de administración

## 📁 Estructura del Proyecto

```
superliga/
├── src/
│   ├── app/              # Rutas de Next.js
│   │   ├── (auth)/      # Páginas de autenticación
│   │   ├── (main)/      # Páginas principales
│   │   ├── (admin)/     # Panel de administración
│   │   └── api/         # API routes
│   ├── components/       # Componentes React
│   ├── lib/             # Utilidades y configuración
│   ├── hooks/           # Custom hooks
│   ├── store/           # Estado global (Zustand)
│   └── types/           # Tipos TypeScript
```

## 🛠️ Tecnologías

- **Frontend:** Next.js 14, React 18, TypeScript
- **Estilos:** Tailwind CSS, Shadcn/ui
- **Backend:** Next.js API Routes, Supabase
- **Base de Datos:** PostgreSQL (Supabase)
- **Autenticación:** Supabase Auth
- **Estado:** Zustand
- **Validación:** Zod, React Hook Form

## 📖 Documentación Completa

Para la documentación completa del proyecto, consulta el archivo `SUPERLIGA_CURSOR_INSTRUCCIONES.md` en el directorio raíz del workspace.

## ⚠️ Importante

**NO olvides configurar las variables de entorno** antes de ejecutar el proyecto. Sin ellas, la aplicación no podrá conectarse a Supabase.
