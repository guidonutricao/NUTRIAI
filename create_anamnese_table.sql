-- SQL para criar a tabela de anamnese

-- Criar tabela anamnese
CREATE TABLE IF NOT EXISTS public.anamnese (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    data JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE public.anamnese ENABLE ROW LEVEL SECURITY;

-- Criar políticas RLS
DROP POLICY IF EXISTS "Users can view own anamnese" ON public.anamnese;
CREATE POLICY "Users can view own anamnese" ON public.anamnese 
    FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own anamnese" ON public.anamnese;
CREATE POLICY "Users can insert own anamnese" ON public.anamnese 
    FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own anamnese" ON public.anamnese;
CREATE POLICY "Users can update own anamnese" ON public.anamnese 
    FOR UPDATE USING (auth.uid() = user_id);

-- Criar índice para melhor performance
CREATE INDEX IF NOT EXISTS idx_anamnese_user_created ON public.anamnese(user_id, created_at DESC);

-- Criar trigger para updated_at
DROP TRIGGER IF EXISTS update_anamnese_updated_at ON public.anamnese;
CREATE TRIGGER update_anamnese_updated_at 
    BEFORE UPDATE ON public.anamnese
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Verificar se foi criada
SELECT table_name, row_security 
FROM information_schema.tables 
WHERE table_name = 'anamnese' AND table_schema = 'public';