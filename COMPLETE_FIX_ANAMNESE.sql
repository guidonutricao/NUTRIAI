-- =====================================================
-- CORREÇÃO COMPLETA - CRIAR COLUNAS E TRIGGER
-- =====================================================

-- 1. PRIMEIRO, VERIFICAR ESTRUTURA ATUAL
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'anamnese' AND table_schema = 'public'
ORDER BY ordinal_position;

-- 2. REMOVER TRIGGER ANTIGO (SE EXISTIR)
DROP TRIGGER IF EXISTS extract_anamnese_data_trigger ON public.anamnese;
DROP TRIGGER IF EXISTS extract_anamnese_data_simple_trigger ON public.anamnese;
DROP FUNCTION IF EXISTS extract_anamnese_data();
DROP FUNCTION IF EXISTS extract_anamnese_data_simple();

-- 3. ADICIONAR TODAS AS COLUNAS NECESSÁRIAS
ALTER TABLE public.anamnese 
ADD COLUMN IF NOT EXISTS nome_completo TEXT,
ADD COLUMN IF NOT EXISTS data_nascimento DATE,
ADD COLUMN IF NOT EXISTS idade TEXT,
ADD COLUMN IF NOT EXISTS sexo TEXT,
ADD COLUMN IF NOT EXISTS cpf TEXT,
ADD COLUMN IF NOT EXISTS telefone TEXT,
ADD COLUMN IF NOT EXISTS email TEXT,
ADD COLUMN IF NOT EXISTS instagram TEXT,
ADD COLUMN IF NOT EXISTS endereco JSONB DEFAULT '{}',
ADD COLUMN IF NOT EXISTS peso TEXT,
ADD COLUMN IF NOT EXISTS altura TEXT,
ADD COLUMN IF NOT EXISTS cintura TEXT,
ADD COLUMN IF NOT EXISTS quadril TEXT,
ADD COLUMN IF NOT EXISTS objetivo TEXT,
ADD COLUMN IF NOT EXISTS onde_conheceu TEXT,
ADD COLUMN IF NOT EXISTS ja_nutricionista TEXT,
ADD COLUMN IF NOT EXISTS o_que_funcionou TEXT,
ADD COLUMN IF NOT EXISTS maior_dificuldade TEXT,
ADD COLUMN IF NOT EXISTS habitos_alimentares JSONB DEFAULT '{}',
ADD COLUMN IF NOT EXISTS estilo_vida JSONB DEFAULT '{}',
ADD COLUMN IF NOT EXISTS saude JSONB DEFAULT '{}',
ADD COLUMN IF NOT EXISTS saude_mulher JSONB DEFAULT '{}',
ADD COLUMN IF NOT EXISTS hormonios JSONB DEFAULT '{}',
ADD COLUMN IF NOT EXISTS refeicoes_atuais JSONB DEFAULT '[]',
ADD COLUMN IF NOT EXISTS treinos JSONB DEFAULT '{}',
ADD COLUMN IF NOT EXISTS observacoes JSONB DEFAULT '{}',
ADD COLUMN IF NOT EXISTS indicacoes TEXT,
ADD COLUMN IF NOT EXISTS data_preenchimento DATE DEFAULT CURRENT_DATE;

-- 4. CRIAR FUNÇÃO SIMPLES (SEM CONVERSÕES PROBLEMÁTICAS)
CREATE OR REPLACE FUNCTION extract_anamnese_data_simple()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.data IS NOT NULL THEN
        -- Extrair como TEXT (sem conversões que podem falhar)
        NEW.nome_completo := NEW.data->>'nomeCompleto';
        NEW.sexo := NEW.data->>'sexo';
        NEW.cpf := NEW.data->>'cpf';
        NEW.telefone := NEW.data->>'telefone';
        NEW.email := NEW.data->>'email';
        NEW.instagram := NEW.data->>'instagram';
        NEW.idade := NEW.data->>'idade';
        NEW.peso := NEW.data->>'peso';
        NEW.altura := NEW.data->>'altura';
        NEW.cintura := NEW.data->>'cintura';
        NEW.quadril := NEW.data->>'quadril';
        NEW.ja_nutricionista := NEW.data->>'jaNutricionista';
        NEW.objetivo := NEW.data->>'objetivo';
        NEW.onde_conheceu := NEW.data->>'ondeConheceu';
        NEW.maior_dificuldade := NEW.data->>'maiorDificuldade';
        NEW.o_que_funcionou := NEW.data->>'oQueFuncionou';
        NEW.indicacoes := NEW.data->>'indicacoes';
        
        -- Dados JSONB (não precisam conversão)
        NEW.endereco := COALESCE(NEW.data->'endereco', '{}');
        NEW.habitos_alimentares := COALESCE(NEW.data->'habitos_alimentares', '{}');
        NEW.estilo_vida := COALESCE(NEW.data->'estilo_vida', '{}');
        NEW.saude := COALESCE(NEW.data->'saude', '{}');
        NEW.saude_mulher := COALESCE(NEW.data->'saude_mulher', '{}');
        NEW.hormonios := COALESCE(NEW.data->'hormonios', '{}');
        NEW.refeicoes_atuais := COALESCE(NEW.data->'refeicoes', '[]');
        NEW.treinos := COALESCE(NEW.data->'treinos', '{}');
        NEW.observacoes := COALESCE(NEW.data->'observacoes', '{}');
        
        -- Data de preenchimento
        NEW.data_preenchimento := CURRENT_DATE;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 5. CRIAR TRIGGER
CREATE TRIGGER extract_anamnese_data_simple_trigger
    BEFORE INSERT OR UPDATE ON public.anamnese
    FOR EACH ROW
    EXECUTE FUNCTION extract_anamnese_data_simple();

-- 6. APLICAR AOS REGISTROS EXISTENTES
UPDATE public.anamnese SET data = data WHERE data IS NOT NULL;

-- 7. VERIFICAR ESTRUTURA FINAL
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'anamnese' AND table_schema = 'public'
ORDER BY ordinal_position;

-- 8. TESTE RÁPIDO
SELECT 'Tabela anamnese configurada com sucesso!' as status,
       'Agora você pode inserir dados com "sim", "não", etc.' as info;

-- =====================================================
-- EXEMPLO DE TESTE:
-- =====================================================
-- INSERT INTO anamnese (user_id, data) VALUES (
--   auth.uid(),
--   '{
--     "nomeCompleto": "João Silva",
--     "idade": "30",
--     "peso": "75.5",
--     "jaNutricionista": "sim",
--     "objetivo": "Ganhar massa muscular"
--   }'::jsonb
-- );
-- =====================================================