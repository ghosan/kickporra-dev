# 🔧 Configuración de Supabase - Instrucciones Paso a Paso

## ⚠️ Error: Invalid URL

Si estás viendo este error, significa que las variables de entorno de Supabase no están configuradas correctamente.

## 📝 Pasos para Configurar Supabase

### 1. Crear Cuenta en Supabase

1. Ve a https://supabase.com
2. Haz clic en "Start your project"
3. Inicia sesión con GitHub o crea una cuenta nueva

### 2. Crear un Proyecto

1. Haz clic en "New Project"
2. Configura tu proyecto:
   - **Name:** `superliga` (o el nombre que prefieras)
   - **Database Password:** Crea una contraseña segura (¡GUÁRDALA!)
   - **Region:** Elige la región más cercana a ti (ej: West Europe)
   - **Pricing Plan:** Free (Plan gratuito es suficiente)

3. Haz clic en "Create new project"
4. Espera 2-3 minutos mientras se crea el proyecto

### 3. Obtener las Claves de API

1. Una vez creado el proyecto, ve a **Settings** (⚙️ en el menú lateral)
2. Selecciona **API** en el submenú
3. Encontrarás dos valores importantes:

   **a) Project URL**
   - Ejemplo: `https://xxxxxxxxxxxxx.supabase.co`
   - Copia este valor completo

   **b) anon public key**
   - Es una cadena larga de texto que empieza con `eyJ...`
   - Haz clic en el ícono de "copiar" para copiarlo

### 4. Configurar Variables de Entorno

1. Abre el archivo `.env.local` en la raíz del proyecto `superliga/`
2. Reemplaza los valores de ejemplo con tus valores reales:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**⚠️ IMPORTANTE:**
- NO uses `tu_url_de_supabase` o `tu_anon_key_de_supabase` - esos son valores de ejemplo
- Los valores deben ser los que obtuviste de tu proyecto de Supabase
- NO subas el archivo `.env.local` a Git (ya está en .gitignore)

### 5. Crear las Tablas en la Base de Datos

1. En Supabase, ve a **SQL Editor** (en el menú lateral)
2. Haz clic en "New query"
3. Copia TODO el script SQL que está en el documento `SUPERLIGA_CURSOR_INSTRUCCIONES.md` en la sección "5.2 Script SQL para Crear las Tablas"
4. Pega el script en el editor
5. Haz clic en "Run" o presiona `Ctrl+Enter`
6. Espera a que se ejecute (puede tardar unos segundos)
7. Deberías ver "Success" si todo salió bien

### 6. Reiniciar el Servidor de Desarrollo

1. Detén el servidor (Ctrl+C en la terminal)
2. Inicia el servidor nuevamente:
   ```bash
   npm run dev
   ```

3. Recarga la página en el navegador

## ✅ Verificación

Si todo está configurado correctamente:

- ✅ La landing page debería cargar sin errores
- ✅ Deberías poder registrarte en `/register`
- ✅ Deberías poder iniciar sesión en `/login`

## 🆘 Solución de Problemas

### Error: "Invalid URL"
- Verifica que `NEXT_PUBLIC_SUPABASE_URL` empiece con `https://`
- Verifica que no tenga espacios al principio o al final

### Error: "Invalid API key"
- Verifica que `NEXT_PUBLIC_SUPABASE_ANON_KEY` sea el "anon public" key, NO el "service_role" key
- Verifica que la clave esté completa (son muy largas)

### Error: "relation does not exist"
- Asegúrate de haber ejecutado el script SQL completo
- Verifica en Supabase > Table Editor que las tablas existen

### Las variables no se cargan
- Asegúrate de que el archivo se llama `.env.local` (con el punto al inicio)
- Reinicia el servidor después de cambiar `.env.local`
- Verifica que estás en la carpeta correcta (`superliga/`)

## 📞 ¿Necesitas Ayuda?

Si sigues teniendo problemas:
1. Verifica que todas las tablas se crearon correctamente en Supabase > Table Editor
2. Verifica las variables de entorno en `.env.local`
3. Revisa la consola del navegador para más detalles del error
