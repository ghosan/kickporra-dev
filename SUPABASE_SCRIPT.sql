-- ============================================
-- KICKPORRA - ESQUEMA DE BASE DE DATOS
-- Ejecutar en Supabase SQL Editor
-- ============================================

-- Habilitar extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLA: profiles (extiende auth.users)
-- ============================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    nombre TEXT,
    alias TEXT UNIQUE,
    avatar_url TEXT,
    nivel TEXT DEFAULT 'Principiante' CHECK (nivel IN ('Principiante', 'Aficionado', 'Experto', 'Maestro')),
    puntos_totales INTEGER DEFAULT 0,
    partidos_pronosticados INTEGER DEFAULT 0,
    es_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABLA: competitions (competiciones)
-- ============================================
CREATE TABLE IF NOT EXISTS public.competitions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre TEXT NOT NULL,
    nombre_corto TEXT,
    temporada TEXT NOT NULL,
    logo_url TEXT,
    estado TEXT DEFAULT 'activa' CHECK (estado IN ('activa', 'futura', 'finalizada')),
    total_jornadas INTEGER DEFAULT 38,
    jornada_actual INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABLA: teams (equipos)
-- ============================================
CREATE TABLE IF NOT EXISTS public.teams (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre TEXT NOT NULL,
    nombre_corto TEXT,
    escudo_url TEXT,
    competition_id UUID REFERENCES public.competitions(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABLA: matches (partidos)
-- ============================================
CREATE TABLE IF NOT EXISTS public.matches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    competition_id UUID NOT NULL REFERENCES public.competitions(id) ON DELETE CASCADE,
    jornada INTEGER NOT NULL,
    equipo_local_id UUID NOT NULL REFERENCES public.teams(id),
    equipo_visitante_id UUID NOT NULL REFERENCES public.teams(id),
    fecha_hora TIMESTAMP WITH TIME ZONE NOT NULL,
    goles_local INTEGER,
    goles_visitante INTEGER,
    estado TEXT DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'en_juego', 'finalizado', 'aplazado')),
    minuto INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABLA: ligas (ligas privadas)
-- ============================================
CREATE TABLE IF NOT EXISTS public.ligas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre TEXT NOT NULL,
    descripcion TEXT,
    codigo TEXT UNIQUE NOT NULL,
    competition_id UUID NOT NULL REFERENCES public.competitions(id) ON DELETE CASCADE,
    creador_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    es_publica BOOLEAN DEFAULT FALSE,
    max_miembros INTEGER DEFAULT 100,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABLA: liga_members (miembros de ligas)
-- ============================================
CREATE TABLE IF NOT EXISTS public.liga_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    liga_id UUID NOT NULL REFERENCES public.ligas(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    puntos_en_liga INTEGER DEFAULT 0,
    partidos_en_liga INTEGER DEFAULT 0,
    posicion INTEGER,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(liga_id, user_id)
);

-- ============================================
-- TABLA: predictions (pronósticos)
-- ============================================
CREATE TABLE IF NOT EXISTS public.predictions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    match_id UUID NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
    liga_id UUID NOT NULL REFERENCES public.ligas(id) ON DELETE CASCADE,
    goles_local INTEGER NOT NULL CHECK (goles_local >= 0 AND goles_local <= 99),
    goles_visitante INTEGER NOT NULL CHECK (goles_visitante >= 0 AND goles_visitante <= 99),
    puntos_obtenidos INTEGER DEFAULT 0,
    acierto_1x2 BOOLEAN DEFAULT FALSE,
    acierto_goles_local BOOLEAN DEFAULT FALSE,
    acierto_goles_visitante BOOLEAN DEFAULT FALSE,
    acierto_diferencia BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, match_id, liga_id)
);

-- ============================================
-- TABLA: news (noticias)
-- ============================================
CREATE TABLE IF NOT EXISTS public.news (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    titulo TEXT NOT NULL,
    contenido TEXT NOT NULL,
    imagen_url TEXT,
    competition_id UUID REFERENCES public.competitions(id) ON DELETE SET NULL,
    autor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    publicado BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABLA: notifications (notificaciones)
-- ============================================
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    tipo TEXT NOT NULL CHECK (tipo IN ('info', 'success', 'warning', 'error', 'recordatorio')),
    titulo TEXT NOT NULL,
    mensaje TEXT NOT NULL,
    leida BOOLEAN DEFAULT FALSE,
    link TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- ÍNDICES para mejorar rendimiento
-- ============================================
CREATE INDEX IF NOT EXISTS idx_matches_competition_jornada ON public.matches(competition_id, jornada);
CREATE INDEX IF NOT EXISTS idx_matches_fecha ON public.matches(fecha_hora);
CREATE INDEX IF NOT EXISTS idx_matches_estado ON public.matches(estado);
CREATE INDEX IF NOT EXISTS idx_predictions_user ON public.predictions(user_id);
CREATE INDEX IF NOT EXISTS idx_predictions_match ON public.predictions(match_id);
CREATE INDEX IF NOT EXISTS idx_predictions_liga ON public.predictions(liga_id);
CREATE INDEX IF NOT EXISTS idx_liga_members_liga ON public.liga_members(liga_id);
CREATE INDEX IF NOT EXISTS idx_liga_members_user ON public.liga_members(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON public.notifications(user_id, leida);
CREATE INDEX IF NOT EXISTS idx_ligas_codigo ON public.ligas(codigo);

-- ============================================
-- FUNCIONES
-- ============================================

-- Función para generar código único de liga
CREATE OR REPLACE FUNCTION generate_liga_code()
RETURNS TEXT AS $$
DECLARE
    chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    result TEXT := '';
    i INTEGER;
BEGIN
    FOR i IN 1..6 LOOP
        result := result || substr(chars, floor(random() * length(chars) + 1)::integer, 1);
    END LOOP;
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Función para calcular puntos de un pronóstico
CREATE OR REPLACE FUNCTION calcular_puntos_pronostico(
    p_goles_local_pred INTEGER,
    p_goles_visitante_pred INTEGER,
    p_goles_local_real INTEGER,
    p_goles_visitante_real INTEGER
)
RETURNS TABLE (
    puntos_totales INTEGER,
    acierto_1x2 BOOLEAN,
    acierto_goles_local BOOLEAN,
    acierto_goles_visitante BOOLEAN,
    acierto_diferencia BOOLEAN
) AS $$
DECLARE
    v_puntos INTEGER := 0;
    v_1x2 BOOLEAN := FALSE;
    v_local BOOLEAN := FALSE;
    v_visitante BOOLEAN := FALSE;
    v_diferencia BOOLEAN := FALSE;
    signo_pred INTEGER;
    signo_real INTEGER;
BEGIN
    -- Calcular signo (1X2)
    signo_pred := SIGN(p_goles_local_pred - p_goles_visitante_pred);
    signo_real := SIGN(p_goles_local_real - p_goles_visitante_real);
    
    -- Acierto 1X2 (48 puntos)
    IF signo_pred = signo_real THEN
        v_1x2 := TRUE;
        v_puntos := v_puntos + 48;
    END IF;
    
    -- Acierto goles local (15 puntos)
    IF p_goles_local_pred = p_goles_local_real THEN
        v_local := TRUE;
        v_puntos := v_puntos + 15;
    END IF;
    
    -- Acierto goles visitante (15 puntos)
    IF p_goles_visitante_pred = p_goles_visitante_real THEN
        v_visitante := TRUE;
        v_puntos := v_puntos + 15;
    END IF;
    
    -- Acierto diferencia de goles (12 puntos)
    IF (p_goles_local_pred - p_goles_visitante_pred) = (p_goles_local_real - p_goles_visitante_real) THEN
        v_diferencia := TRUE;
        v_puntos := v_puntos + 12;
    END IF;
    
    RETURN QUERY SELECT v_puntos, v_1x2, v_local, v_visitante, v_diferencia;
END;
$$ LANGUAGE plpgsql;

-- Función para actualizar puntos cuando se introduce resultado
CREATE OR REPLACE FUNCTION actualizar_puntos_partido()
RETURNS TRIGGER AS $$
DECLARE
    pred RECORD;
    resultado RECORD;
BEGIN
    -- Solo ejecutar si el partido cambia a finalizado y tiene goles
    IF NEW.estado = 'finalizado' AND NEW.goles_local IS NOT NULL AND NEW.goles_visitante IS NOT NULL THEN
        -- Actualizar todos los pronósticos de este partido
        FOR pred IN 
            SELECT id, user_id, liga_id, goles_local, goles_visitante 
            FROM public.predictions 
            WHERE match_id = NEW.id
        LOOP
            -- Calcular puntos
            SELECT * INTO resultado FROM calcular_puntos_pronostico(
                pred.goles_local,
                pred.goles_visitante,
                NEW.goles_local,
                NEW.goles_visitante
            );
            
            -- Actualizar pronóstico
            UPDATE public.predictions SET
                puntos_obtenidos = resultado.puntos_totales,
                acierto_1x2 = resultado.acierto_1x2,
                acierto_goles_local = resultado.acierto_goles_local,
                acierto_goles_visitante = resultado.acierto_goles_visitante,
                acierto_diferencia = resultado.acierto_diferencia,
                updated_at = NOW()
            WHERE id = pred.id;
            
            -- Actualizar puntos en liga_members
            UPDATE public.liga_members SET
                puntos_en_liga = puntos_en_liga + resultado.puntos_totales,
                partidos_en_liga = partidos_en_liga + 1
            WHERE liga_id = pred.liga_id AND user_id = pred.user_id;
            
            -- Actualizar puntos totales del usuario
            UPDATE public.profiles SET
                puntos_totales = puntos_totales + resultado.puntos_totales,
                partidos_pronosticados = partidos_pronosticados + 1,
                updated_at = NOW()
            WHERE id = pred.user_id;
        END LOOP;
        
        -- Recalcular posiciones en todas las ligas afectadas
        -- (se hace con otra función o en la aplicación)
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Crear trigger para actualizar puntos
DROP TRIGGER IF EXISTS trigger_actualizar_puntos ON public.matches;
CREATE TRIGGER trigger_actualizar_puntos
    AFTER UPDATE ON public.matches
    FOR EACH ROW
    EXECUTE FUNCTION actualizar_puntos_partido();

-- Función para crear perfil automáticamente al registrar usuario
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, nombre, alias)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'nombre', split_part(NEW.email, '@', 1)),
        COALESCE(NEW.raw_user_meta_data->>'alias', 'user_' || substr(NEW.id::text, 1, 8))
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para crear perfil en registro
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION handle_new_user();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Habilitar RLS en todas las tablas
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.competitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ligas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.liga_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Eliminar políticas existentes si existen (para re-ejecutar el script)
DO $$ 
BEGIN
    DROP POLICY IF EXISTS "Profiles visibles para usuarios autenticados" ON public.profiles;
    DROP POLICY IF EXISTS "Usuarios pueden actualizar su propio perfil" ON public.profiles;
    DROP POLICY IF EXISTS "Competitions visibles para todos" ON public.competitions;
    DROP POLICY IF EXISTS "Solo admins pueden modificar competitions" ON public.competitions;
    DROP POLICY IF EXISTS "Teams visibles para todos" ON public.teams;
    DROP POLICY IF EXISTS "Solo admins pueden modificar teams" ON public.teams;
    DROP POLICY IF EXISTS "Matches visibles para todos" ON public.matches;
    DROP POLICY IF EXISTS "Solo admins pueden modificar matches" ON public.matches;
    DROP POLICY IF EXISTS "Ligas visibles para miembros" ON public.ligas;
    DROP POLICY IF EXISTS "Usuarios autenticados pueden crear ligas" ON public.ligas;
    DROP POLICY IF EXISTS "Creadores pueden modificar sus ligas" ON public.ligas;
    DROP POLICY IF EXISTS "Creadores pueden eliminar sus ligas" ON public.ligas;
    DROP POLICY IF EXISTS "Liga members visibles para miembros de la liga" ON public.liga_members;
    DROP POLICY IF EXISTS "Usuarios pueden unirse a ligas" ON public.liga_members;
    DROP POLICY IF EXISTS "Usuarios pueden salirse de ligas" ON public.liga_members;
    DROP POLICY IF EXISTS "Predictions propias visibles" ON public.predictions;
    DROP POLICY IF EXISTS "Predictions de otros visibles si partido iniciado" ON public.predictions;
    DROP POLICY IF EXISTS "Usuarios pueden crear sus predictions" ON public.predictions;
    DROP POLICY IF EXISTS "Usuarios pueden modificar sus predictions antes del partido" ON public.predictions;
    DROP POLICY IF EXISTS "News publicadas visibles para todos" ON public.news;
    DROP POLICY IF EXISTS "Solo admins pueden gestionar news" ON public.news;
    DROP POLICY IF EXISTS "Usuarios ven sus notificaciones" ON public.notifications;
    DROP POLICY IF EXISTS "Usuarios pueden marcar leídas sus notificaciones" ON public.notifications;
    DROP POLICY IF EXISTS "Sistema puede crear notificaciones" ON public.notifications;
END $$;

-- Políticas para profiles
CREATE POLICY "Profiles visibles para usuarios autenticados" ON public.profiles
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Usuarios pueden actualizar su propio perfil" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Políticas para competitions (lectura pública)
CREATE POLICY "Competitions visibles para todos" ON public.competitions
    FOR SELECT USING (true);

CREATE POLICY "Solo admins pueden modificar competitions" ON public.competitions
    FOR ALL USING (
        EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND es_admin = true)
    );

-- Políticas para teams (lectura pública)
CREATE POLICY "Teams visibles para todos" ON public.teams
    FOR SELECT USING (true);

CREATE POLICY "Solo admins pueden modificar teams" ON public.teams
    FOR ALL USING (
        EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND es_admin = true)
    );

-- Políticas para matches (lectura pública)
CREATE POLICY "Matches visibles para todos" ON public.matches
    FOR SELECT USING (true);

CREATE POLICY "Solo admins pueden modificar matches" ON public.matches
    FOR ALL USING (
        EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND es_admin = true)
    );

-- Políticas para ligas
CREATE POLICY "Ligas visibles para miembros" ON public.ligas
    FOR SELECT USING (
        es_publica = true OR
        creador_id = auth.uid() OR
        EXISTS (SELECT 1 FROM public.liga_members WHERE liga_id = id AND user_id = auth.uid())
    );

CREATE POLICY "Usuarios autenticados pueden crear ligas" ON public.ligas
    FOR INSERT WITH CHECK (auth.role() = 'authenticated' AND creador_id = auth.uid());

CREATE POLICY "Creadores pueden modificar sus ligas" ON public.ligas
    FOR UPDATE USING (creador_id = auth.uid());

CREATE POLICY "Creadores pueden eliminar sus ligas" ON public.ligas
    FOR DELETE USING (creador_id = auth.uid());

-- Políticas para liga_members
CREATE POLICY "Liga members visibles para miembros de la liga" ON public.liga_members
    FOR SELECT USING (
        EXISTS (SELECT 1 FROM public.liga_members lm WHERE lm.liga_id = liga_id AND lm.user_id = auth.uid())
        OR
        EXISTS (SELECT 1 FROM public.ligas l WHERE l.id = liga_id AND l.creador_id = auth.uid())
    );

CREATE POLICY "Usuarios pueden unirse a ligas" ON public.liga_members
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuarios pueden salirse de ligas" ON public.liga_members
    FOR DELETE USING (auth.uid() = user_id);

-- Políticas para predictions
CREATE POLICY "Predictions propias visibles" ON public.predictions
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Predictions de otros visibles si partido iniciado" ON public.predictions
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.matches m 
            WHERE m.id = match_id 
            AND m.fecha_hora <= NOW()
        )
        AND
        EXISTS (
            SELECT 1 FROM public.liga_members lm 
            WHERE lm.liga_id = liga_id 
            AND lm.user_id = auth.uid()
        )
    );

CREATE POLICY "Usuarios pueden crear sus predictions" ON public.predictions
    FOR INSERT WITH CHECK (
        auth.uid() = user_id
        AND
        EXISTS (
            SELECT 1 FROM public.matches m 
            WHERE m.id = match_id 
            AND m.fecha_hora > NOW()
        )
    );

CREATE POLICY "Usuarios pueden modificar sus predictions antes del partido" ON public.predictions
    FOR UPDATE USING (
        user_id = auth.uid()
        AND
        EXISTS (
            SELECT 1 FROM public.matches m 
            WHERE m.id = match_id 
            AND m.fecha_hora > NOW()
        )
    );

-- Políticas para news (lectura pública)
CREATE POLICY "News publicadas visibles para todos" ON public.news
    FOR SELECT USING (publicado = true);

CREATE POLICY "Solo admins pueden gestionar news" ON public.news
    FOR ALL USING (
        EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND es_admin = true)
    );

-- Políticas para notifications
CREATE POLICY "Usuarios ven sus notificaciones" ON public.notifications
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Usuarios pueden marcar leídas sus notificaciones" ON public.notifications
    FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "Sistema puede crear notificaciones" ON public.notifications
    FOR INSERT WITH CHECK (true);

-- ============================================
-- DATOS INICIALES
-- ============================================

-- Insertar competición de La Liga (solo si no existe)
INSERT INTO public.competitions (id, nombre, nombre_corto, temporada, estado, total_jornadas, jornada_actual)
VALUES (
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'La Liga EA Sports',
    'La Liga',
    '2024-2025',
    'activa',
    38,
    1
)
ON CONFLICT (id) DO NOTHING;

-- Insertar equipos de La Liga (solo si no existen)
INSERT INTO public.teams (nombre, nombre_corto, competition_id) VALUES
('Real Madrid CF', 'RMA', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('FC Barcelona', 'BAR', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Atlético de Madrid', 'ATM', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Sevilla FC', 'SEV', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Real Sociedad', 'RSO', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Real Betis', 'BET', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Villarreal CF', 'VIL', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Athletic Club', 'ATH', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Valencia CF', 'VAL', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Girona FC', 'GIR', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Getafe CF', 'GET', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Osasuna', 'OSA', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Celta de Vigo', 'CEL', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Rayo Vallecano', 'RAY', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('RCD Mallorca', 'MLL', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('UD Las Palmas', 'LPA', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Deportivo Alavés', 'ALA', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('RCD Espanyol', 'ESP', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('CD Leganés', 'LEG', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('Real Valladolid', 'VLL', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11')
ON CONFLICT DO NOTHING;

-- ============================================
-- HABILITAR REALTIME
-- ============================================
DO $$
BEGIN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.matches;
EXCEPTION
    WHEN others THEN NULL;
END $$;

DO $$
BEGIN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.predictions;
EXCEPTION
    WHEN others THEN NULL;
END $$;

DO $$
BEGIN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.liga_members;
EXCEPTION
    WHEN others THEN NULL;
END $$;

DO $$
BEGIN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;
EXCEPTION
    WHEN others THEN NULL;
END $$;
