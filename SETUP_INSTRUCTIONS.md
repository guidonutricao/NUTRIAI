# Instruções de Configuração - Sistema de Autenticação Fitness

## 📋 Visão Geral

Este sistema foi criado para gerenciar usuários fitness com autenticação completa, integração com IA para criação de dietas e treinos, e acompanhamento de evolução.

## 🚀 Funcionalidades Implementadas

### ✅ Sistema de Autenticação
- Cadastro com dados pessoais (peso, altura, nível de atividade, objetivo)
- Login/logout seguro
- Proteção de rotas
- Integração com Supabase Auth

### ✅ Dashboard Principal com 4 Abas
1. **Dieta** - Visualização do plano alimentar personalizado
2. **Treino** - Plano de exercícios criado pela IA
3. **Chat** - Conversa com IA para ajustes na dieta
4. **Evolução** - Registro e acompanhamento de peso e medidas

### ✅ Integração com Webhook
- Envio automático de dados para IA após cadastro
- Comunicação com webhook para chat com IA

## 🛠️ Configuração do Supabase

### 1. Executar as Migrações

Execute o arquivo SQL no seu projeto Supabase:
```sql
-- Arquivo: supabase/migrations/001_initial_schema.sql
-- Este arquivo contém todas as tabelas e políticas necessárias
```

### 2. Configurar Autenticação

No painel do Supabase:
1. Vá em **Authentication > Settings**
2. Configure **Site URL**: `http://localhost:5173` (desenvolvimento)
3. Adicione **Redirect URLs**: `http://localhost:5173/**`

### 3. Verificar Variáveis de Ambiente

Certifique-se que o arquivo `.env` está configurado:
```env
VITE_SUPABASE_PROJECT_ID="seu-project-id"
VITE_SUPABASE_PUBLISHABLE_KEY="sua-anon-key"
VITE_SUPABASE_URL="https://seu-project.supabase.co"
```

## 📊 Estrutura do Banco de Dados

### Tabelas Criadas:
- `profiles` - Dados do usuário (peso, altura, objetivo, etc.)
- `weight_entries` - Registros de peso
- `measurement_entries` - Medidas corporais
- `diet_plans` - Planos alimentares da IA
- `workout_plans` - Planos de treino da IA
- `chat_messages` - Mensagens do chat com IA

## 🔄 Fluxo de Funcionamento

### 1. Cadastro do Usuário
1. Usuário preenche formulário com dados pessoais
2. Dados são salvos no Supabase
3. Webhook é chamado para IA processar dados
4. IA cria dieta e treino personalizados

### 2. Dashboard do Usuário
- **Dieta**: Mostra refeições e macros do dia
- **Treino**: Exibe exercícios organizados por dia
- **Chat**: Permite conversar com IA para ajustes
- **Evolução**: Registra peso e medidas com gráficos

### 3. Integração com IA
- Webhook: `https://n8n.guidonutri.com/webhook-test/f8884fed-03a4-46e3-a5e9-698a85538511`
- Dados enviados: perfil do usuário, mensagens do chat
- IA retorna: planos personalizados, respostas do chat

## 🎯 Como Usar

### Para Desenvolvimento:
```bash
npm run dev
```

### Fluxo do Usuário:
1. Acesse `/auth` para cadastro/login
2. Após login, é redirecionado para `/dashboard`
3. Navegue pelas 4 abas do dashboard
4. Registre evolução na aba "Evolução"
5. Chat com IA na aba "Chat"

## 🔧 Configurações Adicionais

### Webhook da IA
O sistema envia dados para o webhook em dois momentos:
1. **Cadastro**: Dados completos do perfil
2. **Chat**: Mensagens para conversação

### Formato dos Dados Enviados:
```json
{
  "type": "user_registration", // ou "chat_message"
  "user_id": "uuid",
  "email": "email@example.com",
  "weight": 70.5,
  "height": 175,
  "activity_level": "moderately_active",
  "goal": "weight_loss"
}
```

## 📱 Responsividade
- Interface totalmente responsiva
- Funciona em desktop, tablet e mobile
- Design moderno com Tailwind CSS

## 🔒 Segurança
- Row Level Security (RLS) habilitado
- Usuários só acessam seus próprios dados
- Autenticação JWT via Supabase
- Rotas protegidas no frontend

## 🚨 Próximos Passos
1. Configurar o Supabase com as migrações
2. Testar o webhook da IA
3. Personalizar o design conforme necessário
4. Adicionar mais funcionalidades conforme demanda