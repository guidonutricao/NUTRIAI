-- SQL para criar todas as tabelas necessárias no Supabase

-- 1. Criar tipos customizados
CREATE TYPE activity_level AS ENUM (
    'sedentary', 
    'lightly_active', 
    'moderately_active', 
    'very_active', 
    'extremely_active'
);

CREATE TYPE goal_type AS ENUM (
    'weight_loss', 
    'muscle_gain', 
    'body_recomposition'
);

-- 2. Criar tabela profiles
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

-- 3. Criar tabela weight_entries
CREATE TABLE public.weight_entries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    weight DECIMAL(5,2) NOT NULL,
    date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Criar tabela measurement_entries
CREATE TABLE public.measurement_entries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    chest DECIMAL(5,2),
    waist DECIMAL(5,2),
    hips DECIMAL(5,2),
    arms DECIMAL(5,2),
    thighs DECIMAL(5,2),
    date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Criar tabela diet_plans
CREATE TABLE public.diet_plans (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    meals JSONB NOT NULL,
    daily_calories INTEGER NOT NULL,
    daily_protein INTEGER NOT NULL,
    daily_carbs INTEGER NOT NULL,
    daily_fat INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Criar tabela workout_plans
CREATE TABLE public.workout_plans (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    workout_days JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Criar tabela chat_messages
CREATE TABLE public.chat_messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    is_from_ai BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Habilitar RLS (Row Level Security) em todas as tabelas
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weight_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.measurement_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diet_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workout_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- 9. Criar políticas RLS para profiles
CREATE POLICY "Users can view own profile" ON public.profiles 
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles 
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles 
    FOR INSERT WITH CHECK (auth.uid() = id);

-- 10. Criar políticas RLS para weight_entries
CREATE POLICY "Users can view own weight entries" ON public.weight_entries 
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own weight entries" ON public.weight_entries 
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own weight entries" ON public.weight_entries 
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own weight entries" ON public.weight_entries 
    FOR DELETE USING (auth.uid() = user_id);

-- 11. Criar políticas RLS para measurement_entries
CREATE POLICY "Users can view own measurement entries" ON public.measurement_entries 
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own measurement entries" ON public.measurement_entries 
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own measurement entries" ON public.measurement_entries 
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own measurement entries" ON public.measurement_entries 
    FOR DELETE USING (auth.uid() = user_id);

-- 12. Criar políticas RLS para diet_plans
CREATE POLICY "Users can view own diet plans" ON public.diet_plans 
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own diet plans" ON public.diet_plans 
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own diet plans" ON public.diet_plans 
    FOR UPDATE USING (auth.uid() = user_id);

-- 13. Criar políticas RLS para workout_plans
CREATE POLICY "Users can view own workout plans" ON public.workout_plans 
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own workout plans" ON public.workout_plans 
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own workout plans" ON public.workout_plans 
    FOR UPDATE USING (auth.uid() = user_id);

-- 14. Criar políticas RLS para chat_messages
CREATE POLICY "Users can view own chat messages" ON public.chat_messages 
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own chat messages" ON public.chat_messages 
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 15. Criar índices para melhor performance
CREATE INDEX idx_weight_entries_user_date ON public.weight_entries(user_id, date DESC);
CREATE INDEX idx_measurement_entries_user_date ON public.measurement_entries(user_id, date DESC);
CREATE INDEX idx_diet_plans_user_created ON public.diet_plans(user_id, created_at DESC);
CREATE INDEX idx_workout_plans_user_created ON public.workout_plans(user_id, created_at DESC);
CREATE INDEX idx_chat_messages_user_created ON public.chat_messages(user_id, created_at ASC);

-- 16. Criar função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 17. Criar trigger para atualizar updated_at na tabela profiles
CREATE TRIGGER update_profiles_updated_at 
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- 18. Inserir dados de exemplo (opcional - remova se não quiser)
-- Exemplo de plano de dieta para teste
INSERT INTO public.diet_plans (user_id, meals, daily_calories, daily_protein, daily_carbs, daily_fat)
VALUES (
    '00000000-0000-0000-0000-000000000000', -- Substitua pelo ID real do usuário
    '[
        {
            "id": "breakfast",
            "name": "Café da Manhã",
            "time": "07:00",
            "foods": [
                {
                    "name": "Aveia com frutas",
                    "quantity": "1 xícara",
                    "calories": 300,
                    "protein": 10,
                    "carbs": 50,
                    "fat": 8
                }
            ],
            "total_calories": 300,
            "total_protein": 10,
            "total_carbs": 50,
            "total_fat": 8
        }
    ]'::jsonb,
    2000,
    150,
    200,
    70
);

-- Exemplo de plano de treino para teste
INSERT INTO public.workout_plans (user_id, name, description, workout_days)
VALUES (
    '00000000-0000-0000-0000-000000000000', -- Substitua pelo ID real do usuário
    'Treino Iniciante',
    'Plano de treino para iniciantes focado em condicionamento geral',
    '[
        {
            "id": "day1",
            "day": "Segunda-feira",
            "muscle_groups": ["Peito", "Tríceps"],
            "exercises": [
                {
                    "id": "ex1",
                    "name": "Flexão de braço",
                    "sets": 3,
                    "reps": "10-15",
                    "rest": "60s",
                    "notes": "Mantenha o corpo alinhado"
                }
            ],
            "estimated_duration": 45
        }
    ]'::jsonb
);