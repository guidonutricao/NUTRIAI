-- =====================================================
-- SISTEMA DE NUTRIÇÃO - VERSÃO CORRIGIDA PARA SUPABASE
-- =====================================================

-- =====================================================
-- 1. TIPOS CUSTOMIZADOS
-- =====================================================

-- Tipos para atividade física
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

-- Tipos para objetivos
DO $$ BEGIN
    CREATE TYPE goal_type AS ENUM (
        'weight_loss',
        'muscle_gain',
        'body_recomposition'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Tipos para status do plano
DO $$ BEGIN
    CREATE TYPE plan_status AS ENUM (
        'pending',
        'processing',
        'active',
        'completed',
        'cancelled'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- =====================================================
-- 2. TABELA DE PERFIS
-- =====================================================

CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT NOT NULL,
    weight DECIMAL(5,2) NOT NULL,
    height INTEGER NOT NULL,
    activity_level activity_level NOT NULL,
    goal goal_type NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 3. TABELA DE ANAMNESE
-- =====================================================

CREATE TABLE IF NOT EXISTS public.anamnese (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    
    -- Informações Pessoais
    nome_completo TEXT NOT NULL,
    data_nascimento DATE,
    idade INTEGER,
    sexo TEXT,
    cpf TEXT,
    telefone TEXT NOT NULL,
    email TEXT NOT NULL,
    instagram TEXT,
    
    -- Endereço
    endereco JSONB DEFAULT '{}',
    
    -- Medidas e Objetivos
    peso DECIMAL(5,2) NOT NULL,
    altura INTEGER NOT NULL,
    cintura DECIMAL(5,2),
    quadril DECIMAL(5,2),
    objetivo TEXT NOT NULL,
    onde_conheceu TEXT,
    
    -- Histórico
    ja_nutricionista BOOLEAN,
    o_que_funcionou TEXT,
    maior_dificuldade TEXT NOT NULL,
    
    -- Dados estruturados em JSONB
    habitos_alimentares JSONB DEFAULT '{}',
    estilo_vida JSONB DEFAULT '{}',
    saude JSONB DEFAULT '{}',
    saude_mulher JSONB DEFAULT '{}',
    hormonios JSONB DEFAULT '{}',
    refeicoes_atuais JSONB DEFAULT '[]',
    treinos JSONB DEFAULT '{}',
    observacoes JSONB DEFAULT '{}',
    
    -- Metadados
    indicacoes TEXT,
    data_preenchimento DATE DEFAULT CURRENT_DATE,
    status plan_status DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 4. TABELA DE PLANOS ALIMENTARES
-- =====================================================

CREATE TABLE IF NOT EXISTS public.meal_plans (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    anamnese_id UUID REFERENCES public.anamnese(id) ON DELETE CASCADE,
    
    -- Informações do Plano
    nome TEXT NOT NULL DEFAULT 'Plano Alimentar Personalizado',
    descricao TEXT,
    
    -- Metas Nutricionais Diárias
    calorias_diarias INTEGER NOT NULL,
    proteinas_diarias DECIMAL(6,2) NOT NULL,
    carboidratos_diarios DECIMAL(6,2) NOT NULL,
    gorduras_diarias DECIMAL(6,2) NOT NULL,
    fibras_diarias DECIMAL(6,2),
    agua_diaria DECIMAL(4,2),
    
    -- Dados estruturados
    refeicoes JSONB NOT NULL DEFAULT '[]',
    suplementos JSONB DEFAULT '[]',
    orientacoes_gerais TEXT,
    dicas_preparo TEXT,
    substituicoes JSONB DEFAULT '{}',
    
    -- Controle do Plano
    data_inicio DATE DEFAULT CURRENT_DATE,
    data_fim DATE,
    status plan_status DEFAULT 'active',
    versao INTEGER DEFAULT 1,
    
    -- IA Metadata
    ia_prompt_usado TEXT,
    ia_modelo TEXT DEFAULT 'gpt-4',
    ia_confianca DECIMAL(3,2),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 5. TABELA DE PLANOS DE TREINO
-- =====================================================

CREATE TABLE IF NOT EXISTS public.workout_plans (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    anamnese_id UUID REFERENCES public.anamnese(id) ON DELETE CASCADE,
    
    -- Informações do Plano
    nome TEXT NOT NULL DEFAULT 'Plano de Treino Personalizado',
    descricao TEXT,
    objetivo TEXT NOT NULL,
    nivel TEXT NOT NULL,
    
    -- Estrutura do Treino
    dias_por_semana INTEGER NOT NULL,
    duracao_sessao INTEGER,
    tipo_treino TEXT,
    
    -- Dados estruturados
    treinos JSONB NOT NULL DEFAULT '[]',
    periodizacao JSONB DEFAULT '{}',
    orientacoes_gerais TEXT,
    dicas_execucao TEXT,
    cuidados_lesoes TEXT,
    
    -- Controle do Plano
    data_inicio DATE DEFAULT CURRENT_DATE,
    data_fim DATE,
    status plan_status DEFAULT 'active',
    versao INTEGER DEFAULT 1,
    
    -- IA Metadata
    ia_prompt_usado TEXT,
    ia_modelo TEXT DEFAULT 'gpt-4',
    ia_confianca DECIMAL(3,2),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 6. TABELA DE PROGRESSO
-- =====================================================

CREATE TABLE IF NOT EXISTS public.progress_tracking (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    meal_plan_id UUID REFERENCES public.meal_plans(id) ON DELETE CASCADE,
    workout_plan_id UUID REFERENCES public.workout_plans(id) ON DELETE CASCADE,
    
    -- Data do registro
    data_registro DATE DEFAULT CURRENT_DATE,
    
    -- Medidas corporais
    peso DECIMAL(5,2),
    percentual_gordura DECIMAL(4,2),
    massa_muscular DECIMAL(5,2),
    
    -- Medidas circunferência
    cintura DECIMAL(5,2),
    quadril DECIMAL(5,2),
    bracos DECIMAL(5,2),
    coxas DECIMAL(5,2),
    peito DECIMAL(5,2),
    
    -- Fotos e feedback
    fotos JSONB DEFAULT '[]',
    energia_nivel INTEGER CHECK (energia_nivel >= 1 AND energia_nivel <= 10),
    humor_nivel INTEGER CHECK (humor_nivel >= 1 AND humor_nivel <= 10),
    sono_qualidade INTEGER CHECK (sono_qualidade >= 1 AND sono_qualidade <= 10),
    
    -- Aderência
    aderencia_dieta INTEGER CHECK (aderencia_dieta >= 0 AND aderencia_dieta <= 100),
    aderencia_treino INTEGER CHECK (aderencia_treino >= 0 AND aderencia_treino <= 100),
    
    -- Observações
    observacoes TEXT,
    dificuldades TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 7. TABELA DE CHAT
-- =====================================================

CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    
    -- Conteúdo
    mensagem TEXT NOT NULL,
    resposta TEXT,
    tipo TEXT DEFAULT 'geral',
    
    -- Contexto
    meal_plan_id UUID REFERENCES public.meal_plans(id),
    workout_plan_id UUID REFERENCES public.workout_plans(id),
    
    -- IA Metadata
    ia_modelo TEXT DEFAULT 'gpt-4',
    ia_prompt TEXT,
    ia_tokens_usados INTEGER,
    status TEXT DEFAULT 'respondida',
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 8. HABILITAR RLS
-- =====================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anamnese ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meal_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progress_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- 9. POLÍTICAS RLS
-- =====================================================

-- Profiles
DROP POLICY IF EXISTS "Users can manage own profile" ON public.profiles;
CREATE POLICY "Users can manage own profile" ON public.profiles 
    FOR ALL USING (auth.uid() = id);

-- Anamnese
DROP POLICY IF EXISTS "Users can manage own anamnese" ON public.anamnese;
CREATE POLICY "Users can manage own anamnese" ON public.anamnese 
    FOR ALL USING (auth.uid() = user_id);

-- Meal Plans
DROP POLICY IF EXISTS "Users can manage own meal plans" ON public.meal_plans;
CREATE POLICY "Users can manage own meal plans" ON public.meal_plans 
    FOR ALL USING (auth.uid() = user_id);

-- Workout Plans
DROP POLICY IF EXISTS "Users can manage own workout plans" ON public.workout_plans;
CREATE POLICY "Users can manage own workout plans" ON public.workout_plans 
    FOR ALL USING (auth.uid() = user_id);

-- Progress Tracking
DROP POLICY IF EXISTS "Users can manage own progress" ON public.progress_tracking;
CREATE POLICY "Users can manage own progress" ON public.progress_tracking 
    FOR ALL USING (auth.uid() = user_id);

-- Chat Messages
DROP POLICY IF EXISTS "Users can manage own messages" ON public.chat_messages;
CREATE POLICY "Users can manage own messages" ON public.chat_messages 
    FOR ALL USING (auth.uid() = user_id);

-- =====================================================
-- 10. ÍNDICES
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_anamnese_user_status ON public.anamnese(user_id, status);
CREATE INDEX IF NOT EXISTS idx_meal_plans_user_status ON public.meal_plans(user_id, status);
CREATE INDEX IF NOT EXISTS idx_workout_plans_user_status ON public.workout_plans(user_id, status);
CREATE INDEX IF NOT EXISTS idx_progress_user_date ON public.progress_tracking(user_id, data_registro DESC);
CREATE INDEX IF NOT EXISTS idx_chat_user_created ON public.chat_messages(user_id, created_at DESC);

-- =====================================================
-- 11. TRIGGERS
-- =====================================================

-- Função para updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at 
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_anamnese_updated_at ON public.anamnese;
CREATE TRIGGER update_anamnese_updated_at 
    BEFORE UPDATE ON public.anamnese
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_meal_plans_updated_at ON public.meal_plans;
CREATE TRIGGER update_meal_plans_updated_at 
    BEFORE UPDATE ON public.meal_plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_workout_plans_updated_at ON public.workout_plans;
CREATE TRIGGER update_workout_plans_updated_at 
    BEFORE UPDATE ON public.workout_plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 12. VIEWS ÚTEIS
-- =====================================================

-- View para dashboard do usuário
CREATE OR REPLACE VIEW user_dashboard AS
SELECT 
    p.id as user_id,
    p.email,
    p.weight,
    p.height,
    p.goal,
    a.nome_completo,
    a.objetivo,
    a.status as anamnese_status,
    mp.nome as meal_plan_nome,
    mp.status as meal_plan_status,
    wp.nome as workout_plan_nome,
    wp.status as workout_plan_status,
    (SELECT COUNT(*) FROM progress_tracking pt WHERE pt.user_id = p.id) as total_registros_progresso
FROM profiles p
LEFT JOIN anamnese a ON a.user_id = p.id AND a.status IN ('active', 'processing')
LEFT JOIN meal_plans mp ON mp.user_id = p.id AND mp.status = 'active'
LEFT JOIN workout_plans wp ON wp.user_id = p.id AND wp.status = 'active';

-- =====================================================
-- 13. VERIFICAÇÃO FINAL
-- =====================================================

-- Verificar tabelas criadas
SELECT 
    table_name,
    table_type
FROM information_schema.tables 
WHERE table_schema = 'public' 
    AND table_name IN ('profiles', 'anamnese', 'meal_plans', 'workout_plans', 'progress_tracking', 'chat_messages')
ORDER BY table_name;

-- Verificar políticas RLS
SELECT 
    schemaname,
    tablename,
    policyname
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- =====================================================
-- SISTEMA CRIADO COM SUCESSO! 🎉
-- =====================================================