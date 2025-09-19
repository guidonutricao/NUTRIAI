-- =====================================================
-- TABELA ANAMNESE COMPATÍVEL COM O CÓDIGO ATUAL
-- =====================================================

-- Remover tabela se existir (cuidado em produção!)
DROP TABLE IF EXISTS public.anamnese CASCADE;

-- Criar tabela compatível com o código atual
CREATE TABLE public.anamnese (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    
    -- Coluna 'data' que o código está esperando (JSONB flexível)
    data JSONB NOT NULL,
    
    -- Status do processamento
    status TEXT DEFAULT 'pending',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE public.anamnese ENABLE ROW LEVEL SECURITY;

-- Criar política RLS
DROP POLICY IF EXISTS "Users can manage own anamnese" ON public.anamnese;
CREATE POLICY "Users can manage own anamnese" ON public.anamnese 
    FOR ALL USING (auth.uid() = user_id);

-- Criar índice
CREATE INDEX IF NOT EXISTS idx_anamnese_user_status ON public.anamnese(user_id, status);

-- Criar trigger para updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_anamnese_updated_at ON public.anamnese;
CREATE TRIGGER update_anamnese_updated_at 
    BEFORE UPDATE ON public.anamnese
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- TABELAS COMPLEMENTARES (se não existirem)
-- =====================================================

-- Tabela de planos alimentares (compatível com o código existente)
CREATE TABLE IF NOT EXISTS public.diet_plans (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    meals JSONB NOT NULL DEFAULT '[]',
    daily_calories INTEGER NOT NULL DEFAULT 2000,
    daily_protein INTEGER NOT NULL DEFAULT 150,
    daily_carbs INTEGER NOT NULL DEFAULT 200,
    daily_fat INTEGER NOT NULL DEFAULT 70,
    status TEXT DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de planos de treino (compatível com o código existente)
CREATE TABLE IF NOT EXISTS public.workout_plans (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL DEFAULT 'Plano de Treino Personalizado',
    description TEXT,
    workout_days JSONB NOT NULL DEFAULT '[]',
    status TEXT DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de registros de peso (compatível com o código existente)
CREATE TABLE IF NOT EXISTS public.weight_entries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    weight DECIMAL(5,2) NOT NULL,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de medidas corporais (compatível com o código existente)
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

-- Tabela de mensagens do chat (compatível com o código existente)
CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    is_from_ai BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- RLS PARA TABELAS COMPLEMENTARES
-- =====================================================

-- Diet Plans
ALTER TABLE public.diet_plans ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can manage own diet plans" ON public.diet_plans;
CREATE POLICY "Users can manage own diet plans" ON public.diet_plans 
    FOR ALL USING (auth.uid() = user_id);

-- Workout Plans
ALTER TABLE public.workout_plans ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can manage own workout plans" ON public.workout_plans;
CREATE POLICY "Users can manage own workout plans" ON public.workout_plans 
    FOR ALL USING (auth.uid() = user_id);

-- Weight Entries
ALTER TABLE public.weight_entries ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can manage own weight entries" ON public.weight_entries;
CREATE POLICY "Users can manage own weight entries" ON public.weight_entries 
    FOR ALL USING (auth.uid() = user_id);

-- Measurement Entries
ALTER TABLE public.measurement_entries ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can manage own measurement entries" ON public.measurement_entries;
CREATE POLICY "Users can manage own measurement entries" ON public.measurement_entries 
    FOR ALL USING (auth.uid() = user_id);

-- Chat Messages
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can manage own chat messages" ON public.chat_messages;
CREATE POLICY "Users can manage own chat messages" ON public.chat_messages 
    FOR ALL USING (auth.uid() = user_id);

-- =====================================================
-- ÍNDICES PARA PERFORMANCE
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_diet_plans_user ON public.diet_plans(user_id, status);
CREATE INDEX IF NOT EXISTS idx_workout_plans_user ON public.workout_plans(user_id, status);
CREATE INDEX IF NOT EXISTS idx_weight_entries_user_date ON public.weight_entries(user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_measurement_entries_user_date ON public.measurement_entries(user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_chat_messages_user_created ON public.chat_messages(user_id, created_at DESC);

-- =====================================================
-- VERIFICAÇÃO
-- =====================================================

-- Verificar se a tabela foi criada corretamente
SELECT 
    table_name,
    column_name,
    data_type
FROM information_schema.columns 
WHERE table_schema = 'public' 
    AND table_name = 'anamnese'
ORDER BY ordinal_position;

-- Verificar todas as tabelas
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
    AND table_name IN ('anamnese', 'diet_plans', 'workout_plans', 'weight_entries', 'measurement_entries', 'chat_messages')
ORDER BY table_name;

-- =====================================================
-- EXEMPLO DE INSERÇÃO (PARA TESTE)
-- =====================================================

/*
-- Teste de inserção (descomente para testar)
INSERT INTO public.anamnese (user_id, data) VALUES (
    auth.uid(),
    '{
        "nomeCompleto": "João Silva",
        "peso": "75.5",
        "altura": "175",
        "objetivo": "Ganhar massa muscular",
        "maiorDificuldade": "Manter consistência na dieta"
    }'::jsonb
);
*/

-- =====================================================
-- TABELA ANAMNESE COMPATÍVEL CRIADA! ✅
-- =====================================================