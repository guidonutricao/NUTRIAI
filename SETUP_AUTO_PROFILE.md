# Configuração Automática de Perfis

Este arquivo contém as instruções para configurar a criação automática de perfis quando usuários se cadastram.

## O que foi implementado

### 1. Nova Migração (002_auto_profile_creation.sql)
- Cria tabela `students` para dados dos alunos
- Modifica tabela `profiles` para campos opcionais
- Cria trigger automático para novos usuários
- Atualiza usuários existentes

### 2. Hooks Atualizados
- `useDashboardStats`: Lida com campos opcionais
- `useStudentProfile`: Novo hook para dados do estudante

### 3. Tipos Atualizados
- `UserProfile`: Campos opcionais
- `Student`: Nova interface

## Como aplicar

### Opção 1: Migração Completa (se tabela students não existe)
No Supabase Dashboard:
1. Acesse seu projeto no Supabase
2. Vá em "SQL Editor"
3. Execute o conteúdo do arquivo `supabase/migrations/002_auto_profile_creation.sql`

### Opção 2: Migração Simples (se tabela students já existe)
No Supabase Dashboard:
1. Acesse seu projeto no Supabase
2. Vá em "SQL Editor"
3. Execute o conteúdo do arquivo `supabase/migrations/002_auto_profile_creation_simple.sql`

### Opção 3: Apenas Profiles (mais segura)
Se continuar dando erro, use esta opção que trabalha apenas com a tabela profiles:
1. Acesse seu projeto no Supabase
2. Vá em "SQL Editor"
3. Execute o conteúdo do arquivo `supabase/migrations/002_auto_profile_creation_profiles_only.sql`

### Ou via CLI:
```bash
supabase db push
```

## Se der erro "relation students already exists"
Use a **Opção 2** (arquivo `002_auto_profile_creation_simple.sql`)

## Se der erro "column user_id does not exist"
Use a **Opção 3** (arquivo `002_auto_profile_creation_profiles_only.sql`) que:
- Trabalha apenas com a tabela profiles
- Torna campos opcionais com verificações seguras
- Cria trigger automático apenas para profiles
- Atualiza usuários existentes

## Para verificar a estrutura da tabela students
Execute o arquivo `check_students_table.sql` no SQL Editor para ver:
- Se a tabela existe
- Quais colunas tem
- Qual é a estrutura atual

## O que acontece agora

### Quando um usuário se cadastra:
1. **Automaticamente** cria registro na tabela `profiles` com:
   - ID do usuário
   - Email
   - Peso: 0 (padrão, será atualizado na anamnese)
   - Altura: 0 (padrão, será atualizado na anamnese)
   - Nível de atividade: NULL (será definido na anamnese)
   - Objetivo: NULL (será definido na anamnese)

2. **Automaticamente** cria registro na tabela `students` com:
   - ID do usuário
   - Email
   - Nome: extraído dos metadados ou email
   - Status: 'active'

### No Dashboard:
- Usuários novos verão dados padrão (zeros)
- Seção "Complete seu perfil" aparecerá
- Após completar anamnese, dados reais serão mostrados

## Benefícios

1. **Sem erros**: Não mais "Perfil não encontrado"
2. **Experiência fluida**: Usuário pode acessar dashboard imediatamente
3. **Dados organizados**: Separação entre perfil fitness e dados do estudante
4. **Automático**: Não requer intervenção manual

## Estrutura das Tabelas

### profiles
- Dados relacionados ao fitness (peso, altura, objetivos)
- Campos opcionais para permitir criação automática
- Preenchidos completamente na anamnese

### students
- Dados pessoais do aluno (nome, telefone, idade)
- Informações de contato e status
- Usado para gestão de alunos

## Próximos Passos

1. Aplicar a migração no Supabase
2. Testar criação de nova conta
3. Verificar se perfil é criado automaticamente
4. Completar anamnese para preencher dados completos