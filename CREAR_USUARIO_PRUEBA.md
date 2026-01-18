# 👤 Crear Usuario de Prueba - Guía Rápida

## Método 1: Desde la Web (Recomendado)

### Paso 1: Acceder al Registro
1. Abre tu navegador
2. Ve a: `http://localhost:3000/register`
3. O haz clic en "Crear Cuenta Gratis" en la landing page

### Paso 2: Llenar el Formulario
- **Nombre**: Tu nombre (ej: "Juan Pérez")
- **Email**: Un email válido (ej: "test@ejemplo.com")
- **Contraseña**: Mínimo 6 caracteres (ej: "123456")
- **Confirmar Contraseña**: La misma contraseña

### Paso 3: Registrar
1. Haz clic en "Crear Cuenta"
2. **IMPORTANTE**: Supabase enviará un email de confirmación
3. Para desarrollo, puedes verificar el email automáticamente o usar Auth Settings

### Paso 4: Verificar Email (Opcional en Desarrollo)
1. Ve a Supabase Dashboard
2. **Authentication** → **Users**
3. Encuentra tu usuario
4. Si tiene un punto amarillo ⚠️, haz clic en "Confirm email" manualmente

### Paso 5: Iniciar Sesión
1. Ve a: `http://localhost:3000/login`
2. Ingresa tu email y contraseña
3. Serás redirigido automáticamente al Dashboard

---

## Método 2: Desde Supabase Dashboard

### Paso 1: Abrir Supabase
1. Ve a tu proyecto en [Supabase](https://app.supabase.com)
2. Ve a **Authentication** → **Users**

### Paso 2: Crear Usuario Manualmente
1. Haz clic en "Add user" o "+"
2. Ingresa:
   - **Email**: test@ejemplo.com
   - **Password**: Una contraseña segura
   - **Auto Confirm User**: ✅ Marca esta opción (para no necesitar verificar email)
3. Haz clic en "Create user"

### Paso 3: El Perfil se Crea Automáticamente
Gracias al trigger en la base de datos, el perfil se crea automáticamente en la tabla `profiles`.

### Paso 4: Iniciar Sesión
1. Ve a: `http://localhost:3000/login`
2. Usa el email y contraseña que creaste
3. Serás redirigido al Dashboard

---

## Método 3: Deshabilitar Verificación de Email (Solo para Desarrollo)

Si quieres probar sin verificar emails:

### En Supabase:
1. Ve a **Authentication** → **Settings** → **Email Auth**
2. Desactiva temporalmente "Confirm email"
3. O marca "Auto Confirm" en las configuraciones

**⚠️ ADVERTENCIA**: Esto es solo para desarrollo. En producción siempre verifica emails.

---

## Problemas Comunes

### "Invalid login credentials"
- Verifica que el email esté correcto
- Verifica que la contraseña sea correcta
- Asegúrate de que el usuario esté confirmado

### "Email not confirmed"
- Ve a Supabase → Authentication → Users
- Encuentra tu usuario y haz clic en "Confirm email"

### El perfil no se crea
- Verifica que el trigger `handle_new_user()` esté en la base de datos
- Revisa los logs en Supabase para ver errores

---

## Verificar que Todo Funciona

Después de crear usuario e iniciar sesión:

1. ✅ Deberías ver el Dashboard en `/dashboard`
2. ✅ Deberías ver tu nombre en el Navbar (arriba a la derecha)
3. ✅ Deberías ver tus estadísticas (aunque estén en 0)

---

## SQL para Verificar Usuario

Si quieres verificar que el usuario se creó correctamente, ejecuta en Supabase SQL Editor:

```sql
-- Ver todos los usuarios
SELECT * FROM auth.users;

-- Ver todos los perfiles
SELECT * FROM profiles;

-- Ver perfiles con información de usuario
SELECT 
  p.*,
  u.email,
  u.email_confirmed_at,
  u.created_at as user_created_at
FROM profiles p
JOIN auth.users u ON p.id = u.id;
```
