-- =====================================================
-- SISTEMA COMPLETO DE NUTRIÇÃO E TREINO COM IA
-- =====================================================

-- Limpar tabelas existentes se necessário (cuidado em produção!)
-- DROP TABLE IF EXISTS public.meal_plans CASCADE;
-- DROP TABLE IF EXISTS public.workout_plans CASCADE;
-- DROP TABLE IF EXISTS public.anamnese CASCADE;
-- DROP TABLE IF EXISTS public.profiles CASCADE;

-- =====================================================
-- 1. TIPOS CUSTOMIZADOS
-- =====================================================

-- Tipos para atividade física (Harris Benedict)
DO $$ BEGIN
    CREATE TYPE activity_level AS ENUM (
        'sedentary',           -- Sedentário
        'lightly_active',      -- Levemente ativo
        'moderately_active',   -- Moderadamente ativo
        'very_active',         -- Muito ativo
        'extremely_active'     -- Extremamente ativo
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Tipos para objetivos
DO $$ BEGIN
    CREATE TYPE goal_type AS ENUM (
        'weight_loss',         -- Emagrecimento
        'muscle_gain',         -- Ganho de massa
        'body_recomposition'   -- Recomposição corporal
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Tipos para status do plano
DO $$ BEGIN
    CREATE TYPE plan_status AS ENUM (
        'pending',    -- Pendente (aguardando IA)
        'processing', -- Processando
        'active',     -- Ativo
        'completed',  -- Concluído
        'cancelled'   -- Cancelado
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- =====================================================
-- 2. TABELA DE PERFIS (já existente, mas vamos garantir)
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
-- 3. TABELA DE ANAMNESE COMPLETA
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
    
    -- Endereço (JSONB para flexibilidade)
    endereco JSONB DEFAULT '{}',
    
    -- Medidas e Objetivos
    peso DECIMAL(5,2) NOT NULL,
    altura INTEGER NOT NULL,
    cintura DECIMAL(5,2),
    quadril DECIMAL(5,2),
    objetivo TEXT NOT NULL,
    onde_conheceu TEXT,
    
    -- Histórico e Dificuldades
    ja_nutricionista BOOLEAN,
    o_que_funcionou TEXT,
    maior_dificuldade TEXT NOT NULL,
    
    -- Hábitos Alimentares (JSONB para dados complexos)
    habitos_alimentares JSONB DEFAULT '{}',
    
    -- Estilo de Vida
    estilo_vida JSONB DEFAULT '{}',
    
    -- Saúde
    saude JSONB DEFAULT '{}',
    
    -- Saúde da Mulher (se aplicável)
    saude_mulher JSONB DEFAULT '{}',
    
    -- Hormônios
    hormonios JSONB DEFAULT '{}',
    
    -- Rotina Alimentar Atual (6 refeições)
    refeicoes_atuais JSONB DEFAULT '[]',
    
    -- Rotina de Treinos
    treinos JSONB DEFAULT '{}',
    
    -- Observações Finais
    observacoes JSONB DEFAULT '{}',
    
    -- Indicações
    indicacoes TEXT,
    
    -- Metadados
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
    agua_diaria DECIMAL(4,2), -- em litros
    
    -- Refeições do Plano (JSONB estruturado)
    refeicoes JSONB NOT NULL DEFAULT '[]',
    -- Estrutura das refeições:
    -- [
    --   {
    --     "id": "cafe_manha",
    --     "nome": "Café da Manhã",
    --     "horario": "07:00",
    --     "alimentos": [
    --       {
    --         "nome": "Aveia em flocos",
    --         "quantidade": "50g",
    --         "calorias": 190,
    --         "proteinas": 6.9,
    --         "carboidratos": 32.8,
    --         "gorduras": 3.4,
    --         "fibras": 5.2
    --       }
    --     ],
    --     "total_calorias": 350,
    --     "total_proteinas": 15.2,
    --     "total_carboidratos": 45.8,
    --     "total_gorduras": 8.1
    --   }
    -- ]
    
    -- Suplementação Recomendada
    suplementos JSONB DEFAULT '[]',
    -- [
    --   {
    --     "nome": "Whey Protein",
    --     "dosagem": "30g",
    --     "horario": "Pós-treino",
    --     "observacoes": "Misturar com água"
    --   }
    -- ]
    
    -- Orientações Gerais
    orientacoes_gerais TEXT,
    dicas_preparo TEXT,
    substituicoes JSONB DEFAULT '{}', -- Opções de substituição de alimentos
    
    -- Controle do Plano
    data_inicio DATE DEFAULT CURRENT_DATE,
    data_fim DATE,
    status plan_status DEFAULT 'active',
    versao INTEGER DEFAULT 1,
    
    -- IA Metadata
    ia_prompt_usado TEXT, -- Prompt usado para gerar o plano
    ia_modelo TEXT DEFAULT 'gpt-4', -- Modelo de IA usado
    ia_confianca DECIMAL(3,2), -- Nível de confiança da IA (0.00-1.00)
    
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
    nivel TEXT NOT NULL, -- iniciante, intermediário, avançado
    
    -- Estrutura do Treino
    dias_por_semana INTEGER NOT NULL,
    duracao_sessao INTEGER, -- em minutos
    tipo_treino TEXT, -- musculação, funcional, cardio, misto
    
    -- Treinos por Dia (JSONB estruturado)
    treinos JSONB NOT NULL DEFAULT '[]',
    -- Estrutura dos treinos:
    -- [
    --   {
    --     "dia": "Segunda-feira",
    --     "foco": "Peito e Tríceps",
    --     "aquecimento": "10 min esteira",
    --     "exercicios": [
    --       {
    --         "nome": "Supino reto com barra",
    --         "series": 4,
    --         "repeticoes": "8-12",
    --         "descanso": "90s",
    --         "peso_sugerido": "Progressivo",
    --         "observacoes": "Controle a descida",
    --         "musculo_principal": "Peitoral",
    --         "musculos_secundarios": ["Tríceps", "Deltóide anterior"]
    --       }
    --     ],
    --     "alongamento": "10 min alongamento específico",
    --     "duracao_total": 60
    --   }
    -- ]
    
    -- Progressão e Periodização
    periodizacao JSONB DEFAULT '{}',
    -- {
    --   "semana_1_2": "Adaptação - 3x12-15",
    --   "semana_3_4": "Hipertrofia - 4x8-12",
    --   "semana_5_6": "Força - 5x5-8"
    -- }
    
    -- Orientações Gerais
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
-- 6. TABELA DE ACOMPANHAMENTO DE PROGRESSO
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
    
    -- Fotos de progresso (URLs)
    fotos JSONB DEFAULT '[]',
    
    -- Feedback do usuário
    energia_nivel INTEGER CHECK (energia_nivel >= 1 AND energia_nivel <= 10),
    humor_nivel INTEGER CHECK (humor_nivel >= 1 AND humor_nivel <= 10),
    sono_qualidade INTEGER CHECK (sono_qualidade >= 1 AND sono_qualidade <= 10),
    
    -- Aderência aos planos
    aderencia_dieta INTEGER CHECK (aderencia_dieta >= 0 AND aderencia_dieta <= 100),
    aderencia_treino INTEGER CHECK (aderencia_treino >= 0 AND aderencia_treino <= 100),
    
    -- Observações
    observacoes TEXT,
    dificuldades TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 7. TABELA DE MENSAGENS/CHAT COM IA
-- =====================================================

CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    
    -- Conteúdo da mensagem
    mensagem TEXT NOT NULL,
    resposta TEXT,
    
    -- Tipo de interação
    tipo TEXT DEFAULT 'geral', -- geral, ajuste_dieta, ajuste_treino, duvida
    
    -- Contexto (referências aos planos)
    meal_plan_id UUID REFERENCES public.meal_plans(id),
    workout_plan_id UUID REFERENCES public.workout_plans(id),
    
    -- IA Metadata
    ia_modelo TEXT DEFAULT 'gpt-4',
    ia_prompt TEXT,
    ia_tokens_usados INTEGER,
    
    -- Status
    status TEXT DEFAULT 'respondida', -- pendente, processando, respondida, erro
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 8. HABILITAR ROW LEVEL SECURITY (RLS)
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

-- Políticas para profiles
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile" ON public.profiles 
    FOR ALL USING (auth.uid() = id);

-- Políticas para anamnese
DROP POLICY IF EXISTS "Users can manage own anamnese" ON public.anamnese;
CREATE POLICY "Users can manage own anamnese" ON public.anamnese 
    FOR ALL USING (auth.uid() = user_id);

-- Políticas para meal_plans
DROP POLICY IF EXISTS "Users can manage own meal plans" ON public.meal_plans;
CREATE POLICY "Users can manage own meal plans" ON public.meal_plans 
    FOR ALL USING (auth.uid() = user_id);

-- Políticas para workout_plans
DROP POLICY IF EXISTS "Users can manage own workout plans" ON public.workout_plans;
CREATE POLICY "Users can manage own workout plans" ON public.workout_plans 
    FOR ALL USING (auth.uid() = user_id);

-- Políticas para progress_tracking
DROP POLICY IF EXISTS "Users can manage own progress" ON public.progress_tracking;
CREATE POLICY "Users can manage own progress" ON public.progress_tracking 
    FOR ALL USING (auth.uid() = user_id);

-- Políticas para chat_messages
DROP POLICY IF EXISTS "Users can manage own messages" ON public.chat_messages;
CREATE POLICY "Users can manage own messages" ON public.chat_messages 
    FOR ALL USING (auth.uid() = user_id);

-- =====================================================
-- 10. ÍNDICES PARA PERFORMANCE
-- =====================================================

-- Índices para anamnese
CREATE INDEX IF NOT EXISTS idx_anamnese_user_status ON public.anamnese(user_id, status);
CREATE INDEX IF NOT EXISTS idx_anamnese_created ON public.anamnese(created_at DESC);

-- Índices para meal_plans
CREATE INDEX IF NOT EXISTS idx_meal_plans_user_status ON public.meal_plans(user_id, status);
CREATE INDEX IF NOT EXISTS idx_meal_plans_anamnese ON public.meal_plans(anamnese_id);

-- Índices para workout_plans
CREATE INDEX IF NOT EXISTS idx_workout_plans_user_status ON public.workout_plans(user_id, status);
CREATE INDEX IF NOT EXISTS idx_workout_plans_anamnese ON public.workout_plans(anamnese_id);

-- Índices para progress_tracking
CREATE INDEX IF NOT EXISTS idx_progress_user_date ON public.progress_tracking(user_id, data_registro DESC);

-- Índices para chat_messages
CREATE INDEX IF NOT EXISTS idx_chat_user_created ON public.chat_messages(user_id, created_at DESC);

-- =====================================================
-- 11. TRIGGERS PARA UPDATED_AT
-- =====================================================

-- Função para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para todas as tabelas com updated_at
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
LEFT JOIN anamnese a ON a.user_id = p.id AND a.status = 'active'
LEFT JOIN meal_plans mp ON mp.user_id = p.id AND mp.status = 'active'
LEFT JOIN workout_plans wp ON wp.user_id = p.id AND wp.status = 'active';

-- View para estatísticas do progresso
CREATE OR REPLACE VIEW progress_stats AS
SELECT 
    user_id,
    COUNT(*) as total_registros,
    MIN(data_registro) as primeiro_registro,
    MAX(data_registro) as ultimo_registro,
    AVG(peso) as peso_medio,
    MIN(peso) as peso_minimo,
    MAX(peso) as peso_maximo,
    AVG(aderencia_dieta) as aderencia_dieta_media,
    AVG(aderencia_treino) as aderencia_treino_media
FROM progress_tracking
GROUP BY user_id;

-- =====================================================
-- 13. DADOS DE EXEMPLO (OPCIONAL)
-- =====================================================

-- Inserir dados de exemplo para teste (descomente se necessário)
/*
INSERT INTO public.anamnese (
    user_id, nome_completo, telefone, email, peso, altura, objetivo, maior_dificuldade,
    habitos_alimentares, estilo_vida, saude, refeicoes_atuais, treinos
) VALUES (
    '00000000-0000-0000-0000-000000000000', -- Substitua por um user_id real
    'João Silva',
    '+55 11 99999-9999',
    'joao@exemplo.com',
    75.5,
    175,
    'Ganhar massa muscular e definir o corpo',
    'Dificuldade para manter consistência na dieta',
    '{"restricoes": "nenhuma", "preferencias": "carnes, arroz, batata"}',
    '{"trabalho": "escritório", "exercicio": "academia 4x/semana"}',
    '{"problemas": "nenhum", "medicamentos": "nenhum"}',
    '[{"numero": 1, "horario": "07:00", "alimentos": "Pão com café"}]',
    '{"frequencia": "4x por semana", "tipo": "musculação"}'
);
*/

-- =====================================================
-- 14. VERIFICAÇÃO FINAL
-- =====================================================

-- Verificar se todas as tabelas foram criadas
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
    policyname,
    cmd
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- =====================================================
-- SISTEMA COMPLETO CRIADO COM SUCESSO! 🎉
-- =====================================================