# 📤 Subir KickPorra a GitHub y Desplegar en Vercel

## ⚠️ IMPORTANTE

**SÍ, necesitas subir el código a GitHub para desplegar en Vercel.**

Vercel se conecta directamente con GitHub y hace el deploy automáticamente desde allí.

---

## 📋 Pasos Rápidos

### 1️⃣ Inicializar Git en el Proyecto (si no está)

Abre la terminal **en la carpeta `superliga/`**:

```bash
cd superliga
git init
```

### 2️⃣ Añadir Archivos (excepto .env.local)

```bash
# Añadir todos los archivos
git add .

# Verificar que .env.local NO esté en la lista
git status
```

✅ `.env.local` NO debe aparecer porque está en `.gitignore`

### 3️⃣ Primer Commit

```bash
git commit -m "Initial commit - KickPorra MVP"
```

### 4️⃣ Crear Repositorio en GitHub

1. Ve a [github.com/new](https://github.com/new)
2. Nombre: `kickporra`
3. **NO marques** "Initialize with README"
4. Clic en "Create repository"

### 5️⃣ Conectar y Subir

```bash
# Conectar con GitHub (reemplaza TU-USUARIO)
git remote add origin https://github.com/TU-USUARIO/kickporra.git

# Cambiar rama a main
git branch -M main

# Subir código
git push -u origin main
```

### 6️⃣ Desplegar en Vercel

1. Ve a [vercel.com](https://vercel.com)
2. **"Sign Up"** → **"Continue with GitHub"**
3. **"Add New Project"** → Selecciona `kickporra`
4. **Añade variables de entorno**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Clic en **"Deploy"**

### 7️⃣ Configurar Supabase

Después del deploy, actualiza URLs en Supabase:
- Site URL: `https://tu-proyecto.vercel.app`
- Redirect URLs: `https://tu-proyecto.vercel.app/**`

---

## 📖 Guía Completa

Para una guía más detallada con screenshots y troubleshooting:
- Lee `GUIA_DESPLIEGUE_VERCEL.md`

---

## ✅ Checklist

- [ ] Git inicializado en `superliga/`
- [ ] `.env.local` NO se sube a Git (está en .gitignore)
- [ ] Repositorio creado en GitHub
- [ ] Código subido con `git push`
- [ ] Proyecto importado en Vercel
- [ ] Variables de entorno configuradas
- [ ] Deploy exitoso
- [ ] URLs de Supabase actualizadas
