-- =====================================================
-- EXEMPLOS DE INTEGRAÇÃO COM IA - PROCESSAMENTO DE DADOS
-- =====================================================

-- =====================================================
-- 1. FUNÇÃO PARA PROCESSAR ANAMNESE E CRIAR PLANOS
-- =====================================================

CREATE OR REPLACE FUNCTION process_anamnese_with_ai(anamnese_uuid UUID)
RETURNS JSON AS $$
DECLARE
    anamnese_data RECORD;
    ai_prompt TEXT;
    meal_plan_data JSONB;
    workout_plan_data JSONB;
    result JSON;
BEGIN
    -- Buscar dados da anamnese
    SELECT * INTO anamnese_data 
    FROM anamnese 
    WHERE id = anamnese_uuid;
    
    IF NOT FOUND THEN
        RETURN '{"error": "Anamnese não encontrada"}';
    END IF;
    
    -- Construir prompt para IA baseado nos dados da anamnese
    ai_prompt := format(
        'Crie um plano alimentar e de treino personalizado para:
        Nome: %s
        Idade: %s anos
        Peso: %s kg
        Altura: %s cm
        Objetivo: %s
        Maior dificuldade: %s
        Atividade física atual: %s
        Restrições alimentares: %s
        
        Retorne um JSON estruturado com meal_plan e workout_plan.',
        anamnese_data.nome_completo,
        anamnese_data.idade,
        anamnese_data.peso,
        anamnese_data.altura,
        anamnese_data.objetivo,
        anamnese_data.maior_dificuldade,
        anamnese_data.treinos->>'atividadesFisicas',
        anamnese_data.habitos_alimentares->>'restricaoAlimentar'
    );
    
    -- Aqui você faria a chamada para a IA (webhook/API)
    -- Por enquanto, vamos simular uma resposta
    
    -- Atualizar status da anamnese
    UPDATE anamnese 
    SET status = 'processing', updated_at = NOW()
    WHERE id = anamnese_uuid;
    
    -- Retornar dados para processamento
    result := json_build_object(
        'anamnese_id', anamnese_uuid,
        'user_id', anamnese_data.user_id,
        'ai_prompt', ai_prompt,
        'status', 'ready_for_ai_processing'
    );
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 2. EXEMPLO DE INSERÇÃO DE PLANO ALIMENTAR
-- =====================================================

-- Função para inserir plano alimentar criado pela IA
CREATE OR REPLACE FUNCTION insert_ai_meal_plan(
    p_user_id UUID,
    p_anamnese_id UUID,
    p_ai_response JSONB
)
RETURNS UUID AS $$
DECLARE
    new_plan_id UUID;
    sample_refeicoes JSONB;
BEGIN
    -- Exemplo de estrutura de refeições que a IA deve retornar
    sample_refeicoes := '[
        {
            "id": "cafe_manha",
            "nome": "Café da Manhã",
            "horario": "07:00",
            "alimentos": [
                {
                    "nome": "Aveia em flocos",
                    "quantidade": "50g",
                    "calorias": 190,
                    "proteinas": 6.9,
                    "carboidratos": 32.8,
                    "gorduras": 3.4,
                    "fibras": 5.2,
                    "preparo": "Misturar com leite desnatado"
                },
                {
                    "nome": "Banana média",
                    "quantidade": "1 unidade",
                    "calorias": 105,
                    "proteinas": 1.3,
                    "carboidratos": 27,
                    "gorduras": 0.4,
                    "fibras": 3.1,
                    "preparo": "Cortar em fatias"
                },
                {
                    "nome": "Leite desnatado",
                    "quantidade": "200ml",
                    "calorias": 70,
                    "proteinas": 7,
                    "carboidratos": 10,
                    "gorduras": 0.2,
                    "fibras": 0,
                    "preparo": "Aquecer se preferir"
                }
            ],
            "total_calorias": 365,
            "total_proteinas": 15.2,
            "total_carboidratos": 69.8,
            "total_gorduras": 4.0,
            "total_fibras": 8.3,
            "dicas": "Consumir 30 minutos após acordar"
        },
        {
            "id": "lanche_manha",
            "nome": "Lanche da Manhã",
            "horario": "10:00",
            "alimentos": [
                {
                    "nome": "Iogurte grego natural",
                    "quantidade": "150g",
                    "calorias": 130,
                    "proteinas": 15,
                    "carboidratos": 6,
                    "gorduras": 5,
                    "fibras": 0,
                    "preparo": "Consumir gelado"
                },
                {
                    "nome": "Castanha do Pará",
                    "quantidade": "3 unidades",
                    "calorias": 60,
                    "proteinas": 1.4,
                    "carboidratos": 1.2,
                    "gorduras": 6,
                    "fibras": 0.7,
                    "preparo": "Consumir natural"
                }
            ],
            "total_calorias": 190,
            "total_proteinas": 16.4,
            "total_carboidratos": 7.2,
            "total_gorduras": 11.0,
            "total_fibras": 0.7,
            "dicas": "Ótima fonte de proteína e gorduras boas"
        }
    ]'::JSONB;
    
    -- Inserir o plano alimentar
    INSERT INTO meal_plans (
        user_id,
        anamnese_id,
        nome,
        descricao,
        calorias_diarias,
        proteinas_diarias,
        carboidratos_diarios,
        gorduras_diarias,
        fibras_diarias,
        agua_diaria,
        refeicoes,
        suplementos,
        orientacoes_gerais,
        ia_prompt_usado,
        ia_modelo,
        ia_confianca
    ) VALUES (
        p_user_id,
        p_anamnese_id,
        COALESCE(p_ai_response->>'nome', 'Plano Alimentar Personalizado'),
        COALESCE(p_ai_response->>'descricao', 'Plano criado com base na sua anamnese'),
        COALESCE((p_ai_response->>'calorias_diarias')::INTEGER, 2000),
        COALESCE((p_ai_response->>'proteinas_diarias')::DECIMAL, 150.0),
        COALESCE((p_ai_response->>'carboidratos_diarios')::DECIMAL, 200.0),
        COALESCE((p_ai_response->>'gorduras_diarias')::DECIMAL, 70.0),
        COALESCE((p_ai_response->>'fibras_diarias')::DECIMAL, 25.0),
        COALESCE((p_ai_response->>'agua_diaria')::DECIMAL, 2.5),
        COALESCE(p_ai_response->'refeicoes', sample_refeicoes),
        COALESCE(p_ai_response->'suplementos', '[]'::JSONB),
        COALESCE(p_ai_response->>'orientacoes_gerais', 'Siga o plano conforme orientado'),
        p_ai_response->>'prompt_usado',
        COALESCE(p_ai_response->>'modelo', 'gpt-4'),
        COALESCE((p_ai_response->>'confianca')::DECIMAL, 0.95)
    ) RETURNING id INTO new_plan_id;
    
    RETURN new_plan_id;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 3. EXEMPLO DE INSERÇÃO DE PLANO DE TREINO
-- =====================================================

CREATE OR REPLACE FUNCTION insert_ai_workout_plan(
    p_user_id UUID,
    p_anamnese_id UUID,
    p_ai_response JSONB
)
RETURNS UUID AS $$
DECLARE
    new_plan_id UUID;
    sample_treinos JSONB;
BEGIN
    -- Exemplo de estrutura de treinos que a IA deve retornar
    sample_treinos := '[
        {
            "dia": "Segunda-feira",
            "foco": "Peito e Tríceps",
            "aquecimento": "10 minutos de esteira em ritmo moderado",
            "exercicios": [
                {
                    "nome": "Supino reto com barra",
                    "series": 4,
                    "repeticoes": "8-12",
                    "descanso": "90 segundos",
                    "peso_sugerido": "Progressivo (inicie com 60% do seu máximo)",
                    "observacoes": "Controle a descida, explosão na subida",
                    "musculo_principal": "Peitoral maior",
                    "musculos_secundarios": ["Tríceps", "Deltóide anterior"],
                    "tecnica": "Pegada na largura dos ombros, barra tocando o peito"
                },
                {
                    "nome": "Supino inclinado com halteres",
                    "series": 3,
                    "repeticoes": "10-15",
                    "descanso": "75 segundos",
                    "peso_sugerido": "Moderado",
                    "observacoes": "Amplitude completa do movimento",
                    "musculo_principal": "Peitoral superior",
                    "musculos_secundarios": ["Deltóide anterior"],
                    "tecnica": "Banco a 30-45 graus, halteres descendo até o peito"
                },
                {
                    "nome": "Tríceps testa com barra W",
                    "series": 3,
                    "repeticoes": "12-15",
                    "descanso": "60 segundos",
                    "peso_sugerido": "Leve a moderado",
                    "observacoes": "Cotovelos fixos, movimento apenas do antebraço",
                    "musculo_principal": "Tríceps",
                    "musculos_secundarios": [],
                    "tecnica": "Deitado, barra descendo até próximo da testa"
                }
            ],
            "alongamento": "10 minutos de alongamento para peito e tríceps",
            "duracao_total": 60,
            "dicas_dia": "Hidrate-se bem durante o treino, mantenha boa postura"
        },
        {
            "dia": "Terça-feira",
            "foco": "Costas e Bíceps",
            "aquecimento": "10 minutos de remada no ergômetro",
            "exercicios": [
                {
                    "nome": "Puxada frontal",
                    "series": 4,
                    "repeticoes": "8-12",
                    "descanso": "90 segundos",
                    "peso_sugerido": "Progressivo",
                    "observacoes": "Puxar até o peito, contrair as escápulas",
                    "musculo_principal": "Latíssimo do dorso",
                    "musculos_secundarios": ["Bíceps", "Romboides"],
                    "tecnica": "Pegada pronada, largura dos ombros"
                }
            ],
            "alongamento": "10 minutos de alongamento para costas e bíceps",
            "duracao_total": 60,
            "dicas_dia": "Foque na contração das costas, não apenas no peso"
        }
    ]'::JSONB;
    
    -- Inserir o plano de treino
    INSERT INTO workout_plans (
        user_id,
        anamnese_id,
        nome,
        descricao,
        objetivo,
        nivel,
        dias_por_semana,
        duracao_sessao,
        tipo_treino,
        treinos,
        periodizacao,
        orientacoes_gerais,
        ia_prompt_usado,
        ia_modelo,
        ia_confianca
    ) VALUES (
        p_user_id,
        p_anamnese_id,
        COALESCE(p_ai_response->>'nome', 'Plano de Treino Personalizado'),
        COALESCE(p_ai_response->>'descricao', 'Treino criado com base na sua anamnese'),
        COALESCE(p_ai_response->>'objetivo', 'Hipertrofia e condicionamento'),
        COALESCE(p_ai_response->>'nivel', 'intermediário'),
        COALESCE((p_ai_response->>'dias_por_semana')::INTEGER, 4),
        COALESCE((p_ai_response->>'duracao_sessao')::INTEGER, 60),
        COALESCE(p_ai_response->>'tipo_treino', 'musculação'),
        COALESCE(p_ai_response->'treinos', sample_treinos),
        COALESCE(p_ai_response->'periodizacao', '{}'::JSONB),
        COALESCE(p_ai_response->>'orientacoes_gerais', 'Execute os exercícios com boa técnica'),
        p_ai_response->>'prompt_usado',
        COALESCE(p_ai_response->>'modelo', 'gpt-4'),
        COALESCE((p_ai_response->>'confianca')::DECIMAL, 0.95)
    ) RETURNING id INTO new_plan_id;
    
    RETURN new_plan_id;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 4. QUERIES ÚTEIS PARA DASHBOARD
-- =====================================================

-- Query para buscar dados completos do usuário
CREATE OR REPLACE VIEW user_complete_data AS
SELECT 
    p.id,
    p.email,
    a.nome_completo,
    a.peso,
    a.altura,
    a.objetivo,
    a.status as anamnese_status,
    
    -- Plano alimentar atual
    mp.id as meal_plan_id,
    mp.nome as meal_plan_nome,
    mp.calorias_diarias,
    mp.proteinas_diarias,
    mp.status as meal_plan_status,
    
    -- Plano de treino atual
    wp.id as workout_plan_id,
    wp.nome as workout_plan_nome,
    wp.dias_por_semana,
    wp.status as workout_plan_status,
    
    -- Último progresso
    pt.peso as ultimo_peso,
    pt.data_registro as ultima_medicao,
    pt.aderencia_dieta,
    pt.aderencia_treino
    
FROM profiles p
LEFT JOIN anamnese a ON a.user_id = p.id AND a.status IN ('active', 'processing')
LEFT JOIN meal_plans mp ON mp.user_id = p.id AND mp.status = 'active'
LEFT JOIN workout_plans wp ON wp.user_id = p.id AND wp.status = 'active'
LEFT JOIN LATERAL (
    SELECT * FROM progress_tracking pt2 
    WHERE pt2.user_id = p.id 
    ORDER BY pt2.data_registro DESC 
    LIMIT 1
) pt ON true;

-- Query para estatísticas do sistema
CREATE OR REPLACE VIEW system_stats AS
SELECT 
    (SELECT COUNT(*) FROM profiles) as total_usuarios,
    (SELECT COUNT(*) FROM anamnese WHERE status = 'pending') as anamneses_pendentes,
    (SELECT COUNT(*) FROM meal_plans WHERE status = 'active') as planos_alimentares_ativos,
    (SELECT COUNT(*) FROM workout_plans WHERE status = 'active') as planos_treino_ativos,
    (SELECT COUNT(*) FROM progress_tracking WHERE data_registro >= CURRENT_DATE - INTERVAL '7 days') as registros_ultima_semana;

-- =====================================================
-- 5. EXEMPLO DE PROCESSAMENTO COMPLETO
-- =====================================================

-- Função que simula o processamento completo de uma anamnese
CREATE OR REPLACE FUNCTION simulate_complete_ai_processing(anamnese_uuid UUID)
RETURNS JSON AS $$
DECLARE
    meal_plan_id UUID;
    workout_plan_id UUID;
    sample_meal_response JSONB;
    sample_workout_response JSONB;
    result JSON;
BEGIN
    -- Simular resposta da IA para plano alimentar
    sample_meal_response := '{
        "nome": "Plano Hipertrofia Personalizado",
        "descricao": "Plano focado em ganho de massa muscular",
        "calorias_diarias": 2800,
        "proteinas_diarias": 180,
        "carboidratos_diarios": 350,
        "gorduras_diarias": 90,
        "fibras_diarias": 30,
        "agua_diaria": 3.0,
        "modelo": "gpt-4",
        "confianca": 0.92
    }'::JSONB;
    
    -- Simular resposta da IA para plano de treino
    sample_workout_response := '{
        "nome": "Treino Push/Pull/Legs",
        "descricao": "Divisão clássica para hipertrofia",
        "objetivo": "Ganho de massa muscular",
        "nivel": "intermediário",
        "dias_por_semana": 5,
        "duracao_sessao": 75,
        "tipo_treino": "musculação",
        "modelo": "gpt-4",
        "confianca": 0.90
    }'::JSONB;
    
    -- Buscar user_id da anamnese
    DECLARE
        user_uuid UUID;
    BEGIN
        SELECT user_id INTO user_uuid FROM anamnese WHERE id = anamnese_uuid;
        
        -- Criar plano alimentar
        meal_plan_id := insert_ai_meal_plan(user_uuid, anamnese_uuid, sample_meal_response);
        
        -- Criar plano de treino
        workout_plan_id := insert_ai_workout_plan(user_uuid, anamnese_uuid, sample_workout_response);
        
        -- Atualizar status da anamnese
        UPDATE anamnese 
        SET status = 'active', updated_at = NOW()
        WHERE id = anamnese_uuid;
        
        -- Retornar resultado
        result := json_build_object(
            'success', true,
            'anamnese_id', anamnese_uuid,
            'meal_plan_id', meal_plan_id,
            'workout_plan_id', workout_plan_id,
            'message', 'Planos criados com sucesso!'
        );
        
        RETURN result;
    END;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- EXEMPLO DE USO DAS FUNÇÕES
-- =====================================================

/*
-- Para processar uma anamnese específica:
SELECT simulate_complete_ai_processing('uuid-da-anamnese-aqui');

-- Para ver dados completos de um usuário:
SELECT * FROM user_complete_data WHERE id = 'uuid-do-usuario';

-- Para ver estatísticas do sistema:
SELECT * FROM system_stats;
*/