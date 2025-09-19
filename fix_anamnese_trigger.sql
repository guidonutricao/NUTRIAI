-- =====================================================
-- CORREÇÃO DO TRIGGER - CONVERSÃO DE DADOS
-- =====================================================

-- Remover trigger existente
DROP TRIGGER IF EXISTS extract_anamnese_data_trigger ON public.anamnese;
DROP FUNCTION IF EXISTS extract_anamnese_data();

-- =====================================================
-- FUNÇÃO CORRIGIDA PARA EXTRAIR DADOS DO JSONB
-- =====================================================

CREATE OR REPLACE FUNCTION extract_anamnese_data()
RETURNS TRIGGER AS $$
BEGIN
    -- Extrair dados básicos do JSONB 'data' para colunas específicas
    IF NEW.data IS NOT NULL THEN
        -- Informações Pessoais
        NEW.nome_completo := NEW.data->>'nomeCompleto';
        
        -- Data de nascimento (com tratamento de erro)
        BEGIN
            NEW.data_nascimento := (NEW.data->>'dataNascimento')::DATE;
        EXCEPTION WHEN OTHERS THEN
            NEW.data_nascimento := NULL;
        END;
        
        -- Idade (com tratamento de erro)
        BEGIN
            NEW.idade := (NEW.data->>'idade')::INTEGER;
        EXCEPTION WHEN OTHERS THEN
            NEW.idade := NULL;
        END;
        
        NEW.sexo := NEW.data->>'sexo';
        NEW.cpf := NEW.data->>'cpf';
        NEW.telefone := NEW.data->>'telefone';
        NEW.email := NEW.data->>'email';
        NEW.instagram := NEW.data->>'instagram';
        
        -- Endereço
        NEW.endereco := COALESCE(NEW.data->'endereco', '{}');
        
        -- Medidas e Objetivos (com tratamento de erro)
        BEGIN
            NEW.peso := (NEW.data->>'peso')::DECIMAL;
        EXCEPTION WHEN OTHERS THEN
            NEW.peso := NULL;
        END;
        
        BEGIN
            NEW.altura := (NEW.data->>'altura')::INTEGER;
        EXCEPTION WHEN OTHERS THEN
            NEW.altura := NULL;
        END;
        
        BEGIN
            NEW.cintura := (NEW.data->>'cintura')::DECIMAL;
        EXCEPTION WHEN OTHERS THEN
            NEW.cintura := NULL;
        END;
        
        BEGIN
            NEW.quadril := (NEW.data->>'quadril')::DECIMAL;
        EXCEPTION WHEN OTHERS THEN
            NEW.quadril := NULL;
        END;
        
        NEW.objetivo := NEW.data->>'objetivo';
        NEW.onde_conheceu := NEW.data->>'ondeConheceu';
        
        -- Histórico (conversão segura de boolean)
        BEGIN
            CASE 
                WHEN LOWER(NEW.data->>'jaNutricionista') IN ('sim', 'true', '1', 'yes') THEN
                    NEW.ja_nutricionista := TRUE;
                WHEN LOWER(NEW.data->>'jaNutricionista') IN ('nao', 'não', 'false', '0', 'no') THEN
                    NEW.ja_nutricionista := FALSE;
                ELSE
                    NEW.ja_nutricionista := NULL;
            END CASE;
        EXCEPTION WHEN OTHERS THEN
            NEW.ja_nutricionista := NULL;
        END;
        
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
        
        -- Data de preenchimento (com tratamento de erro)
        BEGIN
            NEW.data_preenchimento := COALESCE((NEW.data->>'dataPreenchimento')::DATE, CURRENT_DATE);
        EXCEPTION WHEN OTHERS THEN
            NEW.data_preenchimento := CURRENT_DATE;
        END;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- RECRIAR TRIGGER COM FUNÇÃO CORRIGIDA
-- =====================================================

CREATE TRIGGER extract_anamnese_data_trigger
    BEFORE INSERT OR UPDATE ON public.anamnese
    FOR EACH ROW
    EXECUTE FUNCTION extract_anamnese_data();

-- =====================================================
-- ATUALIZAR REGISTROS EXISTENTES (SE HOUVER)
-- =====================================================

-- Aplicar a função corrigida aos registros existentes
UPDATE public.anamnese SET data = data WHERE data IS NOT NULL;

-- =====================================================
-- VERIFICAÇÃO
-- =====================================================

-- Verificar se a função foi criada
SELECT proname, prosrc 
FROM pg_proc 
WHERE proname = 'extract_anamnese_data';

-- Verificar se o trigger foi criado
SELECT trigger_name, event_manipulation, action_timing
FROM information_schema.triggers 
WHERE trigger_name = 'extract_anamnese_data_trigger';

-- =====================================================
-- TESTE DE INSERÇÃO
-- =====================================================

-- Teste com dados que causavam erro (descomente para testar)
/*
INSERT INTO public.anamnese (user_id, data) VALUES (
    auth.uid(),
    '{
        "nomeCompleto": "Teste Silva",
        "idade": "30",
        "peso": "70.5",
        "altura": "175",
        "jaNutricionista": "sim",
        "objetivo": "Teste de inserção"
    }'::jsonb
);
*/

-- =====================================================
-- FUNÇÃO CORRIGIDA APLICADA! ✅
-- =====================================================