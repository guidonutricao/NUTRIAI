-- =====================================================
-- ATUALIZAÇÃO DA TABELA ANAMNESE - ESTRUTURA COMPLETA
-- =====================================================

-- Backup da tabela atual (opcional, descomente se necessário)
-- CREATE TABLE anamnese_backup AS SELECT * FROM public.anamnese;

-- =====================================================
-- 1. ADICIONAR COLUNAS ESPECÍFICAS À TABELA EXISTENTE
-- =====================================================

-- Informações Pessoais Básicas
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS nome_completo TEXT,
ADD COLUMN IF NOT EXISTS data_nascimento DATE,
ADD COLUMN IF NOT EXISTS idade INTEGER,
ADD COLUMN IF NOT EXISTS sexo TEXT,
ADD COLUMN IF NOT EXISTS cpf TEXT,
ADD COLUMN IF NOT EXISTS telefone TEXT,
ADD COLUMN IF NOT EXISTS email TEXT,
ADD COLUMN IF NOT EXISTS instagram TEXT;

-- Endereço (mantém JSONB para flexibilidade)
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS endereco JSONB DEFAULT '{}';

-- Medidas e Objetivos
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS peso DECIMAL(5,2),
ADD COLUMN IF NOT EXISTS altura INTEGER,
ADD COLUMN IF NOT EXISTS cintura DECIMAL(5,2),
ADD COLUMN IF NOT EXISTS quadril DECIMAL(5,2),
ADD COLUMN IF NOT EXISTS objetivo TEXT,
ADD COLUMN IF NOT EXISTS onde_conheceu TEXT;

-- Histórico e Dificuldades
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS ja_nutricionista BOOLEAN,
ADD COLUMN IF NOT EXISTS o_que_funcionou TEXT,
ADD COLUMN IF NOT EXISTS maior_dificuldade TEXT;

-- Hábitos Alimentares (JSONB para dados complexos)
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS habitos_alimentares JSONB DEFAULT '{}';

-- Estilo de Vida (JSONB para dados complexos)
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS estilo_vida JSONB DEFAULT '{}';

-- Saúde (JSONB para dados complexos)
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS saude JSONB DEFAULT '{}';

-- Saúde da Mulher (JSONB para dados específicos)
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS saude_mulher JSONB DEFAULT '{}';

-- Hormônios (JSONB para dados específicos)
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS hormonios JSONB DEFAULT '{}';

-- Refeições Atuais (JSONB array)
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS refeicoes_atuais JSONB DEFAULT '[]';

-- Treinos (JSONB para dados complexos)
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS treinos JSONB DEFAULT '{}';

-- Observações Finais (JSONB para flexibilidade)
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS observacoes JSONB DEFAULT '{}';

-- Indicações
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS indicacoes TEXT;

-- Data de preenchimento
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS data_preenchimento DATE DEFAULT CURRENT_DATE;

-- =====================================================
-- 2. CRIAR FUNÇÃO PARA EXTRAIR DADOS DO JSONB
-- =====================================================

CREATE OR REPLACE FUNCTION extract_anamnese_data()
RETURNS TRIGGER AS $$
BEGIN
    -- Extrair dados básicos do JSONB 'data' para colunas específicas
    IF NEW.data IS NOT NULL THEN
        -- Informações Pessoais
        NEW.nome_completo := NEW.data->>'nomeCompleto';
        NEW.data_nascimento := (NEW.data->>'dataNascimento')::DATE;
        NEW.idade := (NEW.data->>'idade')::INTEGER;
        NEW.sexo := NEW.data->>'sexo';
        NEW.cpf := NEW.data->>'cpf';
        NEW.telefone := NEW.data->>'telefone';
        NEW.email := NEW.data->>'email';
        NEW.instagram := NEW.data->>'instagram';
        
        -- Endereço
        NEW.endereco := NEW.data->'endereco';
        
        -- Medidas e Objetivos
        NEW.peso := (NEW.data->>'peso')::DECIMAL;
        NEW.altura := (NEW.data->>'altura')::INTEGER;
        NEW.cintura := (NEW.data->>'cintura')::DECIMAL;
        NEW.quadril := (NEW.data->>'quadril')::DECIMAL;
        NEW.objetivo := NEW.data->>'objetivo';
        NEW.onde_conheceu := NEW.data->>'ondeConheceu';
        
        -- Histórico
        NEW.ja_nutricionista := (NEW.data->>'jaNutricionista')::BOOLEAN;
        NEW.o_que_funcionou := NEW.data->>'oQueFuncionou';
        NEW.maior_dificuldade := NEW.data->>'maiorDificuldade';
        
        -- Dados complexos (mantém como JSONB)
        NEW.habitos_alimentares := COALESCE(NEW.data->'habitos_alimentares', '{}');
        NEW.estilo_vida := COALESCE(NEW.data->'estilo_vida', '{}');
        NEW.saude := COALESCE(NEW.data->'saude', '{}');
        NEW.saude_mulher := COALESCE(NEW.data->'saude_mulher', '{}');
        NEW.hormonios := COALESCE(NEW.data->'hormonios', '{}');
        NEW.refeicoes_atuais := COALESCE(NEW.data->'refeicoes', '[]');
        NEW.treinos := COALESCE(NEW.data->'treinos', '{}');
        NEW.observacoes := COALESCE(NEW.data->'observacoes', '{}');
        
        -- Outros campos
        NEW.indicacoes := NEW.data->>'indicacoes';
        NEW.data_preenchimento := COALESCE((NEW.data->>'dataPreenchimento')::DATE, CURRENT_DATE);
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 3. CRIAR TRIGGER PARA EXTRAÇÃO AUTOMÁTICA
-- =====================================================

DROP TRIGGER IF EXISTS extract_anamnese_data_trigger ON public.anamnese;
CREATE TRIGGER extract_anamnese_data_trigger
    BEFORE INSERT OR UPDATE ON public.anamnese
    FOR EACH ROW
    EXECUTE FUNCTION extract_anamnese_data();

-- =====================================================
-- 4. ATUALIZAR REGISTROS EXISTENTES
-- =====================================================

-- Aplicar a função aos registros existentes
UPDATE public.anamnese SET data = data WHERE data IS NOT NULL;

-- =====================================================
-- 5. CRIAR ÍNDICES PARA PERFORMANCE
-- =====================================================

-- Índices para campos mais consultados
CREATE INDEX IF NOT EXISTS idx_anamnese_nome ON public.anamnese(nome_completo);
CREATE INDEX IF NOT EXISTS idx_anamnese_email ON public.anamnese(email);
CREATE INDEX IF NOT EXISTS idx_anamnese_objetivo ON public.anamnese(objetivo);
CREATE INDEX IF NOT EXISTS idx_anamnese_peso_altura ON public.anamnese(peso, altura);

-- Índices JSONB para consultas específicas
CREATE INDEX IF NOT EXISTS idx_anamnese_habitos_gin ON public.anamnese USING GIN (habitos_alimentares);
CREATE INDEX IF NOT EXISTS idx_anamnese_estilo_vida_gin ON public.anamnese USING GIN (estilo_vida);
CREATE INDEX IF NOT EXISTS idx_anamnese_treinos_gin ON public.anamnese USING GIN (treinos);
CREATE INDEX IF NOT EXISTS idx_anamnese_refeicoes_gin ON public.anamnese USING GIN (refeicoes_atuais);

-- =====================================================
-- 6. CRIAR VIEW PARA CONSULTAS SIMPLIFICADAS
-- =====================================================

CREATE OR REPLACE VIEW anamnese_completa AS
SELECT 
    id,
    user_id,
    status,
    
    -- Dados Básicos
    nome_completo,
    idade,
    sexo,
    peso,
    altura,
    objetivo,
    maior_dificuldade,
    
    -- Contato
    email,
    telefone,
    endereco->>'cidade' as cidade,
    endereco->>'estado' as estado,
    
    -- Preferências Alimentares
    habitos_alimentares->>'restricaoAlimentar' as restricoes,
    habitos_alimentares->>'alergiaIntolerancia' as alergias,
    habitos_alimentares->>'carboidratosPreferidos' as carboidratos_preferidos,
    habitos_alimentares->>'proteinasPreferidas' as proteinas_preferidas,
    
    -- Estilo de Vida
    estilo_vida->>'horarioTrabalho' as horario_trabalho,
    estilo_vida->>'acordaHoras' as acorda_horas,
    estilo_vida->>'dormeHoras' as dorme_horas,
    estilo_vida->>'litrosAgua' as litros_agua,
    
    -- Treinos
    treinos->>'atividadesFisicas' as atividades_fisicas,
    treinos->>'horarioTreino' as horario_treino,
    treinos->>'treinaHaQuantoTempo' as experiencia_treino,
    
    -- Saúde
    saude->>'problemaSaude' as problemas_saude,
    saude->>'medicamentoContinuo' as medicamentos,
    saude->>'suplementos' as suplementos,
    
    -- Refeições (quantidade)
    jsonb_array_length(refeicoes_atuais) as total_refeicoes,
    
    -- Metadados
    data_preenchimento,
    created_at,
    updated_at
FROM public.anamnese;

-- =====================================================
-- 7. FUNÇÃO PARA BUSCAR DADOS ESTRUTURADOS
-- =====================================================

CREATE OR REPLACE FUNCTION get_anamnese_for_ai(p_user_id UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'user_id', user_id,
        'dados_basicos', json_build_object(
            'nome', nome_completo,
            'idade', idade,
            'sexo', sexo,
            'peso', peso,
            'altura', altura,
            'objetivo', objetivo,
            'maior_dificuldade', maior_dificuldade
        ),
        'preferencias_alimentares', habitos_alimentares,
        'estilo_vida', estilo_vida,
        'treinos', treinos,
        'saude', saude,
        'refeicoes_atuais', refeicoes_atuais,
        'observacoes', observacoes
    ) INTO result
    FROM public.anamnese
    WHERE user_id = p_user_id
    AND status = 'active'
    ORDER BY created_at DESC
    LIMIT 1;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 8. VERIFICAÇÃO DA ESTRUTURA
-- =====================================================

-- Verificar colunas da tabela
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_schema = 'public' 
    AND table_name = 'anamnese'
ORDER BY ordinal_position;

-- Verificar índices criados
SELECT 
    indexname,
    indexdef
FROM pg_indexes 
WHERE tablename = 'anamnese' 
    AND schemaname = 'public'
ORDER BY indexname;

-- =====================================================
-- 9. EXEMPLO DE CONSULTAS ÚTEIS
-- =====================================================

-- Buscar anamneses por objetivo
-- SELECT * FROM anamnese_completa WHERE objetivo ILIKE '%massa%';

-- Buscar por restrições alimentares
-- SELECT * FROM anamnese WHERE habitos_alimentares->>'restricaoAlimentar' != 'nenhuma';

-- Buscar por nível de atividade
-- SELECT * FROM anamnese WHERE treinos->>'atividadesFisicas' ILIKE '%musculação%';

-- Buscar dados estruturados para IA
-- SELECT get_anamnese_for_ai('user-uuid-here');

-- =====================================================
-- TABELA ANAMNESE ATUALIZADA COM SUCESSO! ✅
-- =====================================================

-- A tabela agora possui:
-- ✅ Colunas específicas para dados principais
-- ✅ JSONB para dados complexos
-- ✅ Trigger automático para extração de dados
-- ✅ Índices otimizados para consultas
-- ✅ View simplificada para relatórios
-- ✅ Função para buscar dados estruturados para IA