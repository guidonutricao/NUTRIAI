-- SQL para corrigir as políticas RLS da tabela profiles

-- 1. Remover políticas existentes
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;

-- 2. Criar políticas RLS mais permissivas
-- Política para SELECT (visualizar)
CREATE POLICY "Enable read access for users based on user_id" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

-- Política para INSERT (criar perfil)
CREATE POLICY "Enable insert for authenticated users only" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Política para UPDATE (atualizar perfil)
CREATE POLICY "Enable update for users based on user_id" ON public.profiles
    FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- 3. Alternativa: Desabilitar RLS temporariamente para testes
-- DESCOMENTE as linhas abaixo se ainda houver problemas
-- ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;

-- 4. Verificar se a função auth.uid() está funcionando
-- Execute esta query para testar:
-- SELECT auth.uid(), auth.role();

-- 5. Política alternativa mais simples (use se as acima não funcionarem)
-- DROP POLICY IF EXISTS "Enable read access for users based on user_id" ON public.profiles;
-- DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON public.profiles;
-- DROP POLICY IF EXISTS "Enable update for users based on user_id" ON public.profiles;

-- CREATE POLICY "profiles_policy" ON public.profiles
--     USING (true) WITH CHECK (true);

-- 6. Garantir que a tabela auth.users existe e está acessível
-- Verificar se o usuário foi criado corretamente no auth.users