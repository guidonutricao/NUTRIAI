-- SQL para desabilitar RLS temporariamente e permitir inserções

-- 1. Desabilitar RLS na tabela profiles
ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;

-- 2. Verificar se a tabela foi criada corretamente
SELECT table_name, row_security 
FROM information_schema.tables 
WHERE table_name = 'profiles' AND table_schema = 'public';

-- 3. Testar inserção manual (substitua os valores)
-- INSERT INTO public.profiles (id, email, weight, height, activity_level, goal)
-- VALUES (
--     '12345678-1234-1234-1234-123456789012',
--     'teste@exemplo.com',
--     70.5,
--     175,
--     'moderately_active',
--     'weight_loss'
-- );

-- 4. Para reabilitar RLS depois que tudo estiver funcionando:
-- ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 5. Verificar usuários autenticados
SELECT id, email, created_at 
FROM auth.users 
ORDER BY created_at DESC 
LIMIT 5;