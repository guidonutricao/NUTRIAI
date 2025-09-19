-- Criar tabela profiles sem RLS inicialmente

-- 1. Remover tabela se existir
DROP TABLE IF EXISTS public.profiles CASCADE;

-- 2. Criar tipos se não existirem
DO $$ BEGIN
    CREATE TYPE activity_level AS ENUM (
        'sedentary', 
        'lightly_active', 
        'moderately_active', 
        'very_active', 
        'extremely_active'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE goal_type AS ENUM (
        'weight_loss', 
        'muscle_gain', 
        'body_recomposition'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 3. Criar tabela profiles SEM RLS
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT NOT NULL,
    weight DECIMAL(5,2) NOT NULL,
    height INTEGER NOT NULL,
    activity_level activity_level NOT NULL,
    goal goal_type NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. NÃO habilitar RLS por enquanto
-- ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 5. Criar função para updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 6. Criar trigger
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at 
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- 7. Verificar se foi criada
SELECT table_name, row_security 
FROM information_schema.tables 
WHERE table_name = 'profiles' AND table_schema = 'public';