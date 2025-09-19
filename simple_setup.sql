-- =====================================================
-- SETUP SIMPLES - APENAS TABELAS ESSENCIAIS
-- =====================================================

-- =====================================================
-- 1. TABELA DE ANAMNESE (PRINCIPAL)
-- =====================================================

CREATE TABLE IF NOT EXISTS public.anamnese (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    
    -- Dados da anamnese em JSONB (flexível)
    data JSONB NOT NULL,
    
    -- Status do processamento
    status TEXT DEFAULT 'pending', -- pending, processing, active
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 2. TABELA DE PLANOS ALIMENTARES
-- =====================================================

CREATE TABLE IF NOT EXISTS public.diet_plans (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    
    -- Dados do plano em JSONB
    meals JSONB NOT NULL DEFAULT '[]',
    daily_calories INTEGER NOT NULL DEFAULT 2000,
    daily_protein INTEGER NOT NULL DEFAULT 150,
    daily_carbs INTEGER NOT NULL DEFAULT 200,
    daily_fat INTEGER NOT NULL DEFAULT 70,
    
    -- Status e metadados
    status TEXT DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 3. TABELA DE PLANOS DE TREINO
-- =====================================================

CREATE TABLE IF NOT EXISTS public.workout_plans (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    
    -- Informações básicas
    name TEXT NOT NULL DEFAULT 'Plano de Treino Personalizado',
    description TEXT,
    
    -- Dados do treino em JSONB
    workout_days JSONB NOT NULL DEFAULT '[]',
    
    -- Status e metadados
    status TEXT DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 4. TABELA DE REGISTROS DE PESO
-- =====================================================

CREATE TABLE IF NOT EXISTS public.weight_entries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    weight DECIMAL(5,2) NOT NULL,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 5. TABELA DE MEDIDAS CORPORAIS
-- =====================================================

CREATE TABLE IF NOT EXISTS public.measurement_entries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    chest DECIMAL(5,2),
    waist DECIMAL(5,2),
    hips DECIMAL(5,2),
    arms DECIMAL(5,2),
    thighs DECIMAL(5,2),
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 6. TABELA DE MENSAGENS DO CHAT
-- =====================================================

CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    is_from_ai BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 7. HABILITAR RLS (SEGURANÇA)
-- =====================================================

ALTER TABLE public.anamnese ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diet_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weight_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.measurement_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- 8. POLÍTICAS RLS (USUÁRIOS SÓ VEEM SEUS DADOS)
-- =====================================================

-- Anamnese
CREATE POLICY "Users can manage own anamnese" ON public.anamnese 
    FOR ALL USING (auth.uid() = user_id);

-- Diet Plans
CREATE POLICY "Users can manage own diet plans" ON public.diet_plans 
    FOR ALL USING (auth.uid() = user_id);

-- Workout Plans
CREATE POLICY "Users can manage own workout plans" ON public.workout_plans 
    FOR ALL USING (auth.uid() = user_id);

-- Weight Entries
CREATE POLICY "Users can manage own weight entries" ON public.weight_entries 
    FOR ALL USING (auth.uid() = user_id);

-- Measurement Entries
CREATE POLICY "Users can manage own measurement entries" ON public.measurement_entries 
    FOR ALL USING (auth.uid() = user_id);

-- Chat Messages
CREATE POLICY "Users can manage own chat messages" ON public.chat_messages 
    FOR ALL USING (auth.uid() = user_id);

-- =====================================================
-- 9. ÍNDICES PARA PERFORMANCE
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_anamnese_user ON public.anamnese(user_id);
CREATE INDEX IF NOT EXISTS idx_diet_plans_user ON public.diet_plans(user_id);
CREATE INDEX IF NOT EXISTS idx_workout_plans_user ON public.workout_plans(user_id);
CREATE INDEX IF NOT EXISTS idx_weight_entries_user_date ON public.weight_entries(user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_measurement_entries_user_date ON public.measurement_entries(user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_chat_messages_user_created ON public.chat_messages(user_id, created_at DESC);

-- =====================================================
-- 10. VERIFICAÇÃO
-- =====================================================

-- Listar tabelas criadas
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
    AND table_name IN ('anamnese', 'diet_plans', 'workout_plans', 'weight_entries', 'measurement_entries', 'chat_messages')
ORDER BY table_name;

-- =====================================================
-- SETUP SIMPLES CONCLUÍDO! ✅
-- =====================================================

-- Para testar, você pode inserir dados de exemplo:
/*
INSERT INTO public.anamnese (user_id, data) VALUES (
    auth.uid(),
    '{"nome": "Teste", "peso": 70, "altura": 175, "objetivo": "Ganhar massa"}'
);
*/