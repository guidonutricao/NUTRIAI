-- Script para verificar a estrutura da tabela students existente

-- Verificar se a tabela students existe
SELECT EXISTS (
    SELECT FROM information_schema.tables 
    WHERE table_schema = 'public' 
    AND table_name = 'students'
) as students_table_exists;

-- Ver a estrutura da tabela students
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_name = 'students' 
AND table_schema = 'public'
ORDER BY ordinal_position;

-- Ver as constraints da tabela students
SELECT 
    tc.constraint_name,
    tc.constraint_type,
    kcu.column_name
FROM information_schema.table_constraints tc
JOIN information_schema.key_column_usage kcu 
    ON tc.constraint_name = kcu.constraint_name
WHERE tc.table_name = 'students' 
AND tc.table_schema = 'public';

-- Ver alguns dados de exemplo (se existirem)
SELECT * FROM students LIMIT 5;