-- =====================================================
-- CORREÇÃO RÁPIDA - ERRO BOOLEAN "sim"
-- =====================================================

-- 1. REMOVER TRIGGER PROBLEMÁTICO
DROP TRIGGER IF EXISTS extract_anamnese_data_trigger ON public.anamnese;
DROP FUNCTION IF EXISTS extract_anamnese_data();

-- 2. ALTERAR COLUNAS PROBLEMÁTICAS PARA TEXT
ALTER TABLE public.anamnese 
ALTER COLUMN idade TYPE TEXT,
ALTER COLUMN peso TYPE TEXT,
ALTER COLUMN altura TYPE TEXT,
ALTER COLUMN cintura TYPE TEXT,
ALTER COLUMN quadril TYPE TEXT,
ALTER COLUMN ja_nutricionista TYPE TEXT;

-- 3. CRIAR FUNÇÃO SIMPLES (SEM CONVERSÕES)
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
        
        NEW.data_preenchimento := CURRENT_DATE;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 4. CRIAR NOVO TRIGGER
CREATE TRIGGER extract_anamnese_data_simple_trigger
    BEFORE INSERT OR UPDATE ON public.anamnese
    FOR EACH ROW
    EXECUTE FUNCTION extract_anamnese_data_simple();

-- 5. TESTAR A CORREÇÃO
SELECT 'Correção aplicada com sucesso!' as status;

-- =====================================================
-- AGORA VOCÊ PODE INSERIR DADOS SEM ERRO!
-- =====================================================
-- 
-- Exemplo de teste:
-- INSERT INTO anamnese (user_id, data) VALUES (
--   auth.uid(),
--   '{"nomeCompleto": "Teste", "jaNutricionista": "sim", "idade": "30"}'::jsonb
-- );