# 🔧 Troubleshooting - "Failed to Fetch"

## 🚨 **Problema: "Failed to Fetch"**

Este erro geralmente indica problemas de conectividade ou configuração. Vamos diagnosticar e resolver:

## 🔍 **Diagnóstico Rápido**

### **1. Acesse a Página de Teste:**
```
http://localhost:5173/test
```

Esta página vai testar:
- ✅ Conectividade com Supabase
- ✅ Autenticação do usuário
- ✅ Acesso às tabelas
- ✅ Inserção de dados
- ✅ Webhook da IA

## 🛠️ **Possíveis Causas e Soluções:**

### **1. Problema de Configuração do Supabase**

#### **Verificar .env:**
```env
VITE_SUPABASE_PROJECT_ID="edltacltedmixrodefzj"
VITE_SUPABASE_PUBLISHABLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
VITE_SUPABASE_URL="https://edltacltedmixrodefzj.supabase.co"
```

#### **Verificar se as variáveis estão carregando:**
```javascript
// No console do navegador:
console.log('URL:', import.meta.env.VITE_SUPABASE_URL)
console.log('Key:', import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY)
```

### **2. Tabela Anamnese Não Existe**

#### **Execute o SQL:**
```sql
-- No Supabase SQL Editor, execute:
-- Arquivo: anamnese_compatible.sql
```

#### **Verificar se a tabela foi criada:**
```sql
SELECT table_name, column_name 
FROM information_schema.columns 
WHERE table_name = 'anamnese' AND table_schema = 'public';
```

### **3. Problemas de RLS (Row Level Security)**

#### **Verificar políticas:**
```sql
SELECT * FROM pg_policies WHERE tablename = 'anamnese';
```

#### **Temporariamente desabilitar RLS (apenas para teste):**
```sql
ALTER TABLE public.anamnese DISABLE ROW LEVEL SECURITY;
```

### **4. Usuário Não Autenticado**

#### **Verificar autenticação:**
```javascript
// No console do navegador:
const { data, error } = await supabase.auth.getUser()
console.log('User:', data.user)
console.log('Error:', error)
```

#### **Fazer login novamente:**
1. Acesse `/auth`
2. Faça login ou cadastre-se
3. Tente novamente

### **5. Problemas de CORS**

#### **Verificar configuração do Supabase:**
1. Acesse o painel do Supabase
2. Vá em **Settings > API**
3. Verifique se a URL está correta
4. Adicione `http://localhost:5173` nas URLs permitidas

### **6. Problemas de Rede**

#### **Verificar conectividade:**
```bash
# Testar se o Supabase está acessível:
curl -I https://edltacltedmixrodefzj.supabase.co/rest/v1/
```

#### **Verificar firewall/proxy:**
- Desabilitar temporariamente antivírus/firewall
- Testar em rede diferente
- Verificar se não há proxy bloqueando

## 🔧 **Soluções Implementadas no Código:**

### **1. Melhor Tratamento de Erros:**
```typescript
// Agora o código tem:
- Timeout de 10 segundos
- Mensagens de erro específicas
- Logs detalhados no console
- Fallback para webhook
- Verificação de autenticação
```

### **2. Logs Detalhados:**
```typescript
// O código agora mostra:
console.log('Salvando anamnese para usuário:', user.id)
console.log('Dados da anamnese:', anamneseData)
console.log('Anamnese salva com sucesso!')
```

### **3. Webhook Não-Bloqueante:**
```typescript
// Se o webhook falhar, não impede o salvamento:
try {
  // Enviar webhook
} catch (webhookError) {
  console.warn('Webhook falhou, mas anamnese foi salva')
  toast.info('Anamnese salva! Processamento da IA será feito em breve.')
}
```

## 🎯 **Passos para Resolver:**

### **1. Execute o SQL:**
```sql
-- No Supabase SQL Editor:
-- Execute: anamnese_compatible.sql
```

### **2. Teste a Conectividade:**
```
-- Acesse: http://localhost:5173/test
-- Execute todos os testes
-- Verifique quais falharam
```

### **3. Verifique o Console:**
```
-- Abra DevTools (F12)
-- Vá na aba Console
-- Tente preencher a anamnese
-- Veja os logs detalhados
```

### **4. Teste Passo a Passo:**
```
1. Faça login em /auth
2. Acesse /test para verificar conectividade
3. Se tudo OK, acesse /anamnese
4. Preencha e envie
5. Verifique logs no console
```

## 📊 **Verificações no Supabase:**

### **1. Verificar se os dados foram salvos:**
```sql
SELECT * FROM anamnese ORDER BY created_at DESC LIMIT 5;
```

### **2. Verificar estrutura da tabela:**
```sql
\d anamnese
```

### **3. Verificar RLS:**
```sql
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename = 'anamnese';
```

## 🚀 **Se Nada Funcionar:**

### **Solução de Emergência:**
1. **Desabilitar RLS temporariamente:**
```sql
ALTER TABLE public.anamnese DISABLE ROW LEVEL SECURITY;
```

2. **Usar dados mock:**
```typescript
// Comentar a linha do Supabase e usar:
console.log('Dados salvos (mock):', formData)
toast.success('Anamnese salva (modo teste)!')
```

3. **Verificar se é problema de ambiente:**
- Testar em navegador diferente
- Testar em modo incógnito
- Limpar cache do navegador

## 📞 **Informações para Debug:**

Quando reportar o problema, inclua:
- ✅ Resultado da página `/test`
- ✅ Logs do console (F12)
- ✅ Mensagem de erro exata
- ✅ Navegador e versão
- ✅ Se o SQL foi executado

**A página `/test` vai mostrar exatamente onde está o problema!** 🎯