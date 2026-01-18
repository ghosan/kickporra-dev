# 🗄️ Guía Completa de Configuración de Supabase

## 📋 Índice

1. [Crear Proyecto en Supabase](#1-crear-proyecto-en-supabase)
2. [Obtener Credenciales](#2-obtener-credenciales)
3. [Ejecutar Script SQL](#3-ejecutar-script-sql)
4. [Configurar Variables de Entorno](#4-configurar-variables-de-entorno)
5. [Verificar Configuración](#5-verificar-configuración)
6. [Configurar URLs para Producción](#6-configurar-urls-para-producción)

---

## 1. Crear Proyecto en Supabase

### Paso 1.1: Crear Cuenta

1. Ve a **[supabase.com](https://supabase.com)**
2. Haz clic en **"Start your project"** o **"Sign In"**
3. Inicia sesión con GitHub, Google, o crea una cuenta nueva

### Paso 1.2: Crear Proyecto Nuevo

1. Una vez dentro, haz clic en **"New Project"** o **"Create a new project"**
2. Completa el formulario:

   **Organization:**
   - Si no tienes organización, créala primero
   - O usa la organización por defecto

   **Project Name:**
   - Nombre: `kickporra-dev` (o el que prefieras para desarrollo)
   - O `kickporra` si quieres usar uno solo

   **Database Password:**
   - ⚠️ **IMPORTANTE**: Crea una contraseña fuerte
   - ⚠️ **GUÁRDALA** - la necesitarás si quieres conectarte directamente
   - Ejemplo: `MiContraseñaSuperSegura123!@#`

   **Region:**
   - Elige la región más cercana a ti
   - Ejemplos: `West Europe (Frankfurt)`, `North America (East)`, etc.

   **Pricing Plan:**
   - Selecciona **"Free"** (plan gratuito, suficiente para empezar)

3. Haz clic en **"Create new project"**
4. ⏳ **Espera 2-3 minutos** mientras se crea el proyecto (verás un progreso en pantalla)

---

## 2. Obtener Credenciales

Una vez que el proyecto esté creado:

### Paso 2.1: Ir a Settings

1. En el menú lateral izquierdo, haz clic en el ícono de **⚙️ Settings** (Configuración)
2. Selecciona **"API"** en el submenú

### Paso 2.2: Copiar Credenciales

Verás dos valores importantes:

**a) Project URL**
```
https://xxxxxxxxxxxxx.supabase.co
```
- Haz clic en el ícono de copiar (📋)
- O selecciónalo y copia (Ctrl+C)

**b) anon public key**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZvc3pyb2VxbmZoaXF6bHV5d2dxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg3NDkyMzIsImV4cCI6MjA4NDMyNTIzMn0.o9lSBXWUiyKPvV2z8e6wGBAVTNNyw2QZUPcvnFOETRM
```
- Es una cadena muy larga que empieza con `eyJ...`
- Haz clic en el ícono de copiar (📋)
- ⚠️ **IMPORTANTE**: Usa el "anon public" key, NO el "service_role" key

**📝 Guarda estas dos credenciales** - las necesitarás después.

---

## 3. Ejecutar Script SQL

### Paso 3.1: Abrir SQL Editor

1. En el menú lateral izquierdo, haz clic en **"SQL Editor"**
2. Haz clic en **"New query"** o en el botón **"+"**

### Paso 3.2: Copiar y Pegar el Script

1. Abre el archivo `SUPABASE_SCRIPT.sql` que está en la carpeta `superliga/`
2. **Copia TODO el contenido** del script (Ctrl+A, Ctrl+C)
3. Pégalo en el editor SQL de Supabase (Ctrl+V)
4. ⚠️ **IMPORTANTE**: Asegúrate de copiar TODO, incluyendo las secciones de RLS (Row Level Security) y los datos iniciales

### Paso 3.3: Ejecutar el Script

1. Verifica que el script esté completo
2. Haz clic en **"Run"** o presiona **Ctrl+Enter** (o **Cmd+Enter** en Mac)
3. ⏳ Espera 10-30 segundos mientras se ejecuta

### Paso 3.4: Verificar Ejecución

- ✅ **Si todo va bien**: Verás mensajes de éxito y "Success. No rows returned"
- ❌ **Si hay errores**: Aparecerán en rojo - revisa qué falló

**⚠️ IMPORTANTE**: Si hay errores por tablas ya existentes, es normal. El script usa `CREATE TABLE IF NOT EXISTS` donde es posible.

---

## 4. Configurar Variables de Entorno

### Paso 4.1: Crear/Editar `.env.local`

1. En la carpeta `superliga/`, busca el archivo `.env.local`
2. Si no existe, créalo
3. Abre el archivo con un editor de texto

### Paso 4.2: Añadir las Variables

Pega esto en `.env.local` y reemplaza con tus valores:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Modo Demo (opcional - para desarrollo sin Supabase)
# NEXT_PUBLIC_DEMO_MODE=false
```

**Ejemplo real** (reemplaza con tus valores):
```env
NEXT_PUBLIC_SUPABASE_URL=https://foszroeqnfhiqzluywgq.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZvc3pyb2VxbmZoaXF6bHV5d2dxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg3NDkyMzIsImV4cCI6MjA4NDMyNTIzMn0.o9lSBXWUiyKPvV2z8e6wGBAVTNNyw2QZUPcvnFOETRM
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Paso 4.3: Guardar y Reiniciar

1. **Guarda el archivo** (Ctrl+S)
2. **Detén el servidor** de Next.js si está corriendo (Ctrl+C)
3. **Reinicia el servidor**:
   ```bash
   npm run dev
   ```

---

## 5. Verificar Configuración

### Paso 5.1: Verificar Tablas en Supabase

1. En Supabase, ve a **"Table Editor"** en el menú lateral
2. Deberías ver estas tablas creadas:
   - ✅ `profiles`
   - ✅ `competitions`
   - ✅ `teams`
   - ✅ `matches`
   - ✅ `ligas`
   - ✅ `liga_members`
   - ✅ `predictions`
   - ✅ `news`
   - ✅ `notifications`

### Paso 5.2: Verificar Datos Iniciales

En **"Table Editor"** > `competitions`:
- Deberías ver una competición "La Liga EA Sports"

En **"Table Editor"** > `teams`:
- Deberías ver 20 equipos de La Liga

### Paso 5.3: Probar la Aplicación

1. Abre `http://localhost:3000`
2. Ve a `/register` y crea una cuenta de prueba
3. Inicia sesión en `/login`
4. Ve a `/dashboard` - deberías ver el dashboard

---

## 6. Configurar URLs para Producción

Cuando despliegues a Vercel, actualiza esto en Supabase:

### Paso 6.1: Actualizar Site URL

1. En Supabase, ve a **Settings** → **Authentication** → **URL Configuration**
2. En **"Site URL"**, cambia a:
   ```
   https://tu-proyecto.vercel.app
   ```

### Paso 6.2: Añadir Redirect URLs

En **"Redirect URLs"**, añade:
```
https://tu-proyecto.vercel.app/**
https://tu-proyecto.vercel.app/callback/**
```

O puedes añadir:
```
https://tu-proyecto.vercel.app/*
```

Esto permite que el login/registro funcione correctamente en producción.

---

## ✅ Checklist Final

Antes de considerar Supabase configurado:

- [ ] Proyecto creado en Supabase
- [ ] Credenciales copiadas (URL y ANON KEY)
- [ ] Script SQL ejecutado sin errores críticos
- [ ] Tablas visibles en Table Editor
- [ ] Datos iniciales cargados (competition, teams)
- [ ] Variables de entorno configuradas en `.env.local`
- [ ] Servidor de Next.js reiniciado
- [ ] Puedes registrarte y hacer login

---

## 🆘 Solución de Problemas

### Error: "relation does not exist"
- **Causa**: Las tablas no se crearon
- **Solución**: Ejecuta el script SQL completo de nuevo

### Error: "duplicate key value violates unique constraint"
- **Causa**: Ya existe un registro con ese valor único
- **Solución**: Normal en datos iniciales, puedes ignorarlo o eliminar y re-ejecutar

### Error: "permission denied for table"
- **Causa**: Las políticas RLS no están configuradas
- **Solución**: Verifica que el script SQL incluya las políticas RLS (están incluidas)

### Las variables no funcionan
- **Causa**: El servidor no se reinició después de cambiar `.env.local`
- **Solución**: Detén y reinicia `npm run dev`

---

## 📝 Notas Importantes

1. **Una sola vez**: El script SQL solo se ejecuta una vez. Después, los datos se añaden normalmente.

2. **Mismo proyecto en local y producción**: 
   - Puedes usar el mismo proyecto para ambos (datos mezclados)
   - O crear dos proyectos separados (recomendado)

3. **Backup**: Supabase hace backups automáticos, pero siempre es bueno exportar datos importantes.

4. **Límites del plan gratuito**:
   - 500 MB de base de datos
   - 2 GB de bandwidth
   - Suficiente para empezar

---

**¿Listo?** Sigue al siguiente archivo para ver el script SQL completo.
