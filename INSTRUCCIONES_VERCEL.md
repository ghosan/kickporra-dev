# 🚀 Instrucciones para Desplegar en Vercel

## 📋 Pasos en la Pantalla de Vercel

### ✅ Ya Completado
- [x] Repositorio conectado: `ghosan/kickporra-dev`
- [x] Rama seleccionada: `main`
- [x] Nombre del proyecto: `kickporra-dev`

### 🔧 Pasos a Realizar AHORA

#### 1️⃣ Verificar Framework Preset

- **Framework Preset:** Debe mostrar **"Next.js"**
- Si muestra **"Other"**, haz clic en **"Edit"** y selecciona **"Next.js"**
- Vercel detectará automáticamente Next.js y configurará los comandos

#### 2️⃣ Configurar Variables de Entorno (⚠️ IMPORTANTE)

**ANTES de hacer clic en "Deploy":**

1. Busca la sección **"Environment Variables"** (está colapsada)
2. Haz clic para expandirla
3. Añade estas 3 variables una por una:

**Variable 1:**
- **Key:** `NEXT_PUBLIC_SUPABASE_URL`
- **Value:** Tu URL de Supabase (ej: `https://foszroeqnfhiqzluywgq.supabase.co`)
- **Environments:** Marca todas las opciones (Production, Preview, Development)
- Clic en **"Add"**

**Variable 2:**
- **Key:** `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Value:** Tu anon key de Supabase (la puedes copiar de Supabase → Settings → API)
- **Environments:** Marca todas las opciones
- Clic en **"Add"**

**Variable 3:**
- **Key:** `NEXT_PUBLIC_APP_URL`
- **Value:** Por ahora déjalo vacío (Vercel te dará la URL después)
- **Environments:** Marca todas las opciones
- Clic en **"Add"**

#### 3️⃣ Verificar Configuración

Verifica que tengas:
- ✅ Framework Preset: **Next.js**
- ✅ Root Directory: `./`
- ✅ Environment Variables: **3 variables añadidas**

#### 4️⃣ Desplegar

1. Haz clic en el botón **"Deploy"** (botón negro grande)
2. ⏳ Espera **2-5 minutos** mientras Vercel:
   - Instala dependencias (`npm install`)
   - Compila el proyecto (`npm run build`)
   - Despliega la aplicación

#### 5️⃣ Obtener la URL de Producción

Después del deploy:
- Verás: **"Congratulations! Your project has been deployed"**
- Obtendrás una URL como: `https://kickporra-dev-xxxxx.vercel.app`
- **📝 Copia esta URL** - la necesitarás para configurar Supabase

#### 6️⃣ Configurar Supabase para Producción

1. Ve a tu proyecto en **Supabase**
2. **Settings** → **Authentication** → **URL Configuration**
3. **Site URL:** Cambia a tu URL de Vercel (ej: `https://kickporra-dev-xxxxx.vercel.app`)
4. **Redirect URLs:** Añade `https://kickporra-dev-xxxxx.vercel.app/**`
5. Clic en **"Save"**

#### 7️⃣ (Opcional) Actualizar `NEXT_PUBLIC_APP_URL`

Si quieres, puedes actualizar la variable `NEXT_PUBLIC_APP_URL` en Vercel con tu URL de producción.

---

## ✅ Checklist Final

- [ ] Framework Preset configurado como **Next.js**
- [ ] Variables de entorno añadidas (3 variables)
- [ ] Deploy iniciado
- [ ] Deploy exitoso (sin errores)
- [ ] URL de producción obtenida
- [ ] Site URL actualizada en Supabase
- [ ] Redirect URLs añadidas en Supabase

---

## 🆘 Si hay Errores

### Error: "Build Failed"
- Verifica que todas las variables de entorno estén configuradas
- Revisa los logs de build en Vercel

### Error: "Environment variable not found"
- Asegúrate de haber añadido las 3 variables de entorno
- Verifica que estén marcadas para todos los ambientes (Production, Preview, Development)

### Error en Supabase: "Invalid redirect URL"
- Verifica que hayas añadido la URL de Vercel en Supabase → Authentication → URL Configuration

---

**¿Listo?** Sigue estos pasos en orden y tu aplicación estará online en menos de 10 minutos.
