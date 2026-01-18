# 🚀 Guía Completa: Desplegar KickPorra en Vercel

## 📋 Índice

1. [Preparar el Código para Git](#1-preparar-el-código-para-git)
2. [Crear Repositorio en GitHub](#2-crear-repositorio-en-github)
3. [Subir Código a GitHub](#3-subir-código-a-github)
4. [Desplegar en Vercel](#4-desplegar-en-vercel)
5. [Configurar Variables de Entorno](#5-configurar-variables-de-entorno)
6. [Configurar Supabase para Producción](#6-configurar-supabase-para-producción)
7. [Verificar Despliegue](#7-verificar-despliegue)

---

## 1. Preparar el Código para Git

### Paso 1.1: Verificar que `.gitignore` esté correcto

Abre `.gitignore` en la carpeta `superliga/` y verifica que incluya:

```
# Variables de entorno (NO subir a Git)
.env*.local
.env

# Node modules
node_modules/

# Build de Next.js
.next/
out/

# Otros archivos sensibles
*.log
.DS_Store
```

✅ **Esto es importante**: `.env.local` NO debe subirse a Git por seguridad.

### Paso 1.2: Inicializar Git (si no está inicializado)

Abre la terminal en la carpeta `superliga/`:

```bash
cd superliga
git init
```

Si Git ya está inicializado, puedes saltarte este paso.

### Paso 1.3: Verificar qué archivos se van a subir

```bash
git status
```

Deberías ver los archivos de tu proyecto. **NO deberías ver `.env.local`** en la lista.

---

## 2. Crear Repositorio en GitHub

### Paso 2.1: Crear cuenta en GitHub (si no tienes)

1. Ve a [github.com](https://github.com)
2. Clic en **"Sign up"** o **"Sign in"** si ya tienes cuenta
3. Completa el registro

### Paso 2.2: Crear repositorio nuevo

1. En GitHub, haz clic en el botón **"+"** (arriba derecha) → **"New repository"**
2. O ve a [github.com/new](https://github.com/new)

3. Completa el formulario:
   - **Repository name**: `kickporra` (o el nombre que prefieras)
   - **Description**: "Aplicación de porras deportivas - KickPorra"
   - **Visibility**: Elige **Public** o **Private** (gratis)
   - **NO marques** "Initialize with README" (ya tienes archivos)
   - **NO marques** "Add .gitignore" (ya tienes uno)
   - **NO marques** "Choose a license"

4. Haz clic en **"Create repository"**

5. ⚠️ **IMPORTANTE**: GitHub te mostrará instrucciones. **NO ejecutes nada todavía**. 
   Solo necesitas la URL del repositorio:
   ```
   https://github.com/tu-usuario/kickporra.git
   ```

---

## 3. Subir Código a GitHub

### Paso 3.1: Añadir todos los archivos

En la terminal (estando en `superliga/`):

```bash
# Añadir todos los archivos al staging
git add .

# Verificar qué se va a subir (opcional)
git status
```

### Paso 3.2: Hacer el primer commit

```bash
git commit -m "Initial commit - KickPorra MVP"
```

### Paso 3.3: Conectar con GitHub

```bash
# Añadir el repositorio remoto (reemplaza TU-USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU-USUARIO/kickporra.git

# Verificar que se añadió correctamente
git remote -v
```

### Paso 3.4: Subir el código

```bash
# Cambiar nombre de rama a 'main' si es necesario
git branch -M main

# Subir código a GitHub
git push -u origin main
```

Si te pide autenticación:
- Usa tu **username** y **Personal Access Token** (no tu contraseña)
- Para crear un token: GitHub → Settings → Developer settings → Personal access tokens → Generate new token
- Permisos: `repo` (acceso completo a repositorios)

✅ **¡Listo!** Tu código ya está en GitHub.

---

## 4. Desplegar en Vercel

### Paso 4.1: Crear cuenta en Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Haz clic en **"Sign Up"**
3. **Selecciona "Continue with GitHub"** (recomendado - más fácil)
4. Autoriza a Vercel a acceder a tus repositorios

### Paso 4.2: Importar Proyecto

1. Una vez dentro de Vercel, haz clic en **"Add New..."** → **"Project"**
2. Si conectaste con GitHub, verás tus repositorios
3. Busca y selecciona **"kickporra"** (o el nombre que le pusiste)
4. Haz clic en **"Import"**

### Paso 4.3: Configurar el Proyecto

Vercel detectará automáticamente que es Next.js. Solo verifica:

- **Framework Preset**: Next.js (debería estar automático)
- **Root Directory**: `./` (dejar por defecto)
- **Build Command**: `npm run build` (automático)
- **Output Directory**: `.next` (automático)

**NO hagas clic en "Deploy" todavía** - primero configura las variables de entorno.

---

## 5. Configurar Variables de Entorno

### Paso 5.1: Añadir Variables antes de Desplegar

En la misma pantalla de configuración, busca **"Environment Variables"**:

1. Haz clic en **"Environment Variables"**
2. Añade estas 3 variables:

**Variable 1:**
- **Name**: `NEXT_PUBLIC_SUPABASE_URL`
- **Value**: Tu URL de Supabase (ej: `https://foszroeqnfhiqzluywgq.supabase.co`)
- **Environment**: Marca todas (Production, Preview, Development)

**Variable 2:**
- **Name**: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Value**: Tu anon key de Supabase
- **Environment**: Marca todas

**Variable 3:**
- **Name**: `NEXT_PUBLIC_APP_URL`
- **Value**: Por ahora deja vacío o usa `https://tu-proyecto.vercel.app` (Vercel te dará la URL después)
- **Environment**: Marca todas

3. Haz clic en **"Add"** para cada variable
4. Cuando termines, haz clic en **"Deploy"**

### Paso 5.2: Esperar el Despliegue

- ⏳ El despliegue toma **2-5 minutos**
- Verás el progreso en tiempo real
- Cuando termine, verás: **"Congratulations! Your project has been deployed"**

### Paso 5.3: Obtener la URL de Producción

Después del despliegue, Vercel te dará una URL:
```
https://kickporra-xxxxx.vercel.app
```
O si configuraste un dominio:
```
https://tu-dominio.com
```

**📝 Copia esta URL** - la necesitarás para configurar Supabase.

---

## 6. Configurar Supabase para Producción

### Paso 6.1: Actualizar Site URL

1. Ve a tu proyecto en **Supabase**
2. **Settings** → **Authentication** → **URL Configuration**
3. En **"Site URL"**, cambia de `http://localhost:3000` a tu URL de Vercel:
   ```
   https://kickporra-xxxxx.vercel.app
   ```

### Paso 6.2: Añadir Redirect URLs

En la misma sección, en **"Redirect URLs"**, añade:

```
https://kickporra-xxxxx.vercel.app/**
https://kickporra-xxxxx.vercel.app/callback/**
https://kickporra-xxxxx.vercel.app/*
```

O simplemente:
```
https://kickporra-xxxxx.vercel.app/*
```

Haz clic en **"Save"**.

---

## 7. Verificar Despliegue

### Paso 7.1: Probar la Aplicación

1. Abre la URL de Vercel en tu navegador
2. Deberías ver la **landing page** de KickPorra
3. Prueba registrarte (`/register`)
4. Prueba iniciar sesión (`/login`)
5. Prueba acceder al dashboard (`/dashboard`)

### Paso 7.2: Actualizar `NEXT_PUBLIC_APP_URL` (Opcional)

Si quieres que la variable `NEXT_PUBLIC_APP_URL` tenga el valor correcto:

1. En Vercel, ve a tu proyecto
2. **Settings** → **Environment Variables**
3. Edita `NEXT_PUBLIC_APP_URL` y cambia el valor a tu URL de Vercel
4. Vercel hará un redeploy automático

---

## ✅ Checklist Final

Antes de considerar el despliegue completo:

- [ ] Código subido a GitHub
- [ ] Repositorio público o privado configurado
- [ ] Proyecto importado en Vercel
- [ ] Variables de entorno configuradas en Vercel
- [ ] Despliegue exitoso (sin errores)
- [ ] URL de producción obtenida
- [ ] Site URL actualizada en Supabase
- [ ] Redirect URLs añadidas en Supabase
- [ ] Login/registro funciona en producción
- [ ] Dashboard carga correctamente

---

## 🔄 Actualizaciones Futuras

Cuando hagas cambios en el código:

```bash
# 1. Guardar cambios
git add .
git commit -m "Descripción de los cambios"

# 2. Subir a GitHub
git push

# 3. Vercel detectará automáticamente y redeplegará
```

Vercel está conectado a GitHub y hace **deploy automático** cada vez que subes cambios.

---

## 🆘 Problemas Comunes

### Error: "Repository not found"
- **Causa**: La URL del repositorio es incorrecta o no tienes acceso
- **Solución**: Verifica la URL: `git remote -v` y corrígela si es necesario

### Error en Build: "Environment variable not found"
- **Causa**: Las variables de entorno no están configuradas en Vercel
- **Solución**: Ve a Settings → Environment Variables y añádelas

### Error: "Invalid redirect URL" en producción
- **Causa**: Las Redirect URLs no están configuradas en Supabase
- **Solución**: Añade tu URL de Vercel en Supabase → Authentication → URL Configuration

### Build funciona pero la app no carga
- **Causa**: Puede ser problema de caché o variables de entorno
- **Solución**: En Vercel, ve a Deployments → ... → Redeploy

---

## 📝 Comandos Rápidos de Git

```bash
# Ver estado
git status

# Añadir archivos
git add .

# Hacer commit
git commit -m "Mensaje descriptivo"

# Subir a GitHub
git push

# Ver historial
git log

# Ver ramas
git branch
```

---

## 🎯 Resultado Final

Después de completar todos los pasos:

- ✅ Tu aplicación estará en `https://tu-proyecto.vercel.app`
- ✅ Funcionará igual que en local
- ✅ Los datos estarán en Supabase (misma base de datos que usas localmente)
- ✅ Cada cambio que subas a GitHub se desplegará automáticamente

---

**¿Listo para desplegar?** Sigue los pasos en orden y tu aplicación estará online en menos de 10 minutos.
