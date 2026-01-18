# 🚀 Guía de Despliegue en Vercel

## ✅ Respuesta Corta

**SÍ, puedes desarrollar todo en local y desplegarlo a Vercel sin problemas.**

Todo funciona exactamente igual. Solo necesitas configurar las variables de entorno.

---

## 📋 Pasos para Desplegar

### 1. Preparar el Código

Asegúrate de que tu código esté en Git:

```bash
cd superliga
git init
git add .
git commit -m "Initial commit"
```

### 2. Subir a GitHub

1. Crea un repositorio en [GitHub](https://github.com)
2. Sube tu código:

```bash
git remote add origin https://github.com/tu-usuario/tu-repositorio.git
git push -u origin main
```

### 3. Desplegar en Vercel

1. Ve a [vercel.com](https://vercel.com) y crea cuenta
2. Clic en "Add New Project"
3. Importa tu repositorio de GitHub
4. **IMPORTANTE**: En "Environment Variables", añade:
   - `NEXT_PUBLIC_SUPABASE_URL` = (tu URL de Supabase)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (tu anon key de Supabase)
   - `NEXT_PUBLIC_APP_URL` = (tu URL de Vercel, ej: `https://tu-proyecto.vercel.app`)
5. Clic en "Deploy"

### 4. Configurar Supabase para Producción

**MUY IMPORTANTE**: Después del despliegue, ve a Supabase:

1. **Settings** → **Authentication** → **URL Configuration**
2. **Site URL**: Cambia a `https://tu-proyecto.vercel.app`
3. **Redirect URLs**: Añade:
   - `https://tu-proyecto.vercel.app/**`
   - `https://tu-proyecto.vercel.app/callback/**`

Esto permite que el login/registro funcione en producción.

---

## ⚙️ Variables de Entorno

### En Local (`.env.local`)
```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### En Vercel (Environment Variables)
```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co (igual)
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key (igual)
NEXT_PUBLIC_APP_URL=https://tu-proyecto.vercel.app (cambia)
```

---

## ✅ Verificación Pre-Despliegue

Antes de desplegar, verifica:

- [ ] No hay URLs hardcodeadas (`localhost`, `127.0.0.1`)
- [ ] Todas las URLs usan variables de entorno o `window.location.origin`
- [ ] Las variables `NEXT_PUBLIC_*` están en `.env.local`
- [ ] El proyecto hace build correctamente: `npm run build`

---

## 🔍 Código que Ya Funciona en Producción

Tu código ya está preparado:

✅ `window.location.origin` - Funciona en local y producción
✅ Variables de entorno - `process.env.NEXT_PUBLIC_*` funcionan en ambos
✅ Middleware de auth - Funciona igual
✅ Supabase clients - Usan variables de entorno

---

## ⚠️ Única Diferencia: URLs de Supabase Auth

La única cosa que debes actualizar después del despliegue son las **URLs de redirección en Supabase**. Esto es necesario para que el login/registro funcione correctamente.

---

## 🧪 Probar en Local Antes de Desplegar

Puedes probar que todo funciona como en producción:

```bash
# Build de producción local
npm run build

# Ejecutar versión de producción
npm start
```

Esto simula cómo funcionará en Vercel.

---

## 📝 Checklist Final

Antes de desplegar:

- [ ] Código subido a GitHub
- [ ] Variables de entorno configuradas en Vercel
- [ ] Build local funciona (`npm run build`)
- [ ] Desplegado en Vercel
- [ ] URLs de Supabase actualizadas
- [ ] Probar login/registro en producción
- [ ] Probar funcionalidades principales

---

## 🆘 Problemas Comunes

### "Invalid redirect URL"
- **Solución**: Actualiza las Redirect URLs en Supabase para incluir tu dominio de Vercel

### "Invalid API key"
- **Solución**: Verifica que las variables de entorno en Vercel sean correctas

### "Row Level Security policy violation"
- **Solución**: Las políticas RLS deben estar configuradas en Supabase (ya las tienes)

### Build falla en Vercel
- **Solución**: Verifica `npm run build` localmente primero

---

**Conclusión**: Puedes desarrollar tranquilamente en local. Todo funcionará igual en Vercel. Solo configura las variables de entorno y las URLs de Supabase después del despliegue.
