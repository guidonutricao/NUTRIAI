# 🔧 Correção do Erro: "Could not find the 'data' column"

## 🚨 **Problema Identificado:**
O código da anamnese está tentando inserir dados na coluna `data` da tabela `anamnese`, mas a estrutura atual da tabela não possui essa coluna.

## ✅ **Solução Rápida:**

### **1. Execute o SQL Compatível**
Execute o arquivo `anamnese_compatible.sql` no Supabase SQL Editor:

```sql
-- Este SQL cria a tabela anamnese com a coluna 'data' que o código espera
-- E também cria todas as outras tabelas necessárias
```

### **2. Estrutura da Tabela Corrigida:**
```sql
CREATE TABLE public.anamnese (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    data JSONB NOT NULL,  -- ← Esta coluna estava faltando!
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🔄 **Como os Dados São Salvos:**

### **Frontend (Anamnese.tsx):**
```typescript
// O código atual faz isso:
const { error } = await supabase
  .from('anamnese')
  .insert([{
    user_id: userId,
    data: formData,  // ← Todos os dados da anamnese em JSONB
    created_at: new Date().toISOString()
  }])
```

### **Estrutura dos Dados (JSONB):**
```json
{
  "nomeCompleto": "João Silva",
  "dataNascimento": "1990-01-01",
  "idade": "33",
  "peso": "75.5",
  "altura": "175",
  "objetivo": "Ganhar massa muscular",
  "endereco": {
    "rua": "Rua das Flores",
    "numero": "123",
    "cidade": "São Paulo"
  },
  "refeicoes": [
    {
      "numero": 1,
      "horario": "07:00",
      "oQuecome": "Pão com café",
      "oQueGostaria": "Aveia com frutas"
    }
  ],
  "habitos_alimentares": {
    "restricaoAlimentar": "nenhuma",
    "carboidratosPreferidos": "arroz, batata"
  }
  // ... todos os outros campos da anamnese
}
```

## 🗄️ **Tabelas Criadas:**

### **Principais:**
1. ✅ `anamnese` - Dados da anamnese (coluna `data` JSONB)
2. ✅ `diet_plans` - Planos alimentares criados pela IA
3. ✅ `workout_plans` - Planos de treino criados pela IA
4. ✅ `weight_entries` - Registros de peso do usuário
5. ✅ `measurement_entries` - Medidas corporais
6. ✅ `chat_messages` - Mensagens do chat com IA

### **Características:**
- ✅ **RLS habilitado** - Usuários só veem seus dados
- ✅ **Índices otimizados** - Consultas rápidas
- ✅ **Triggers automáticos** - updated_at atualizado
- ✅ **JSONB flexível** - Estrutura adaptável

## 🚀 **Fluxo Completo Funcionando:**

### **1. Usuário Preenche Anamnese:**
```
/anamnese → 13 steps → Dados salvos em anamnese.data (JSONB)
```

### **2. Webhook Processa:**
```
Webhook recebe → IA processa → Cria diet_plans + workout_plans
```

### **3. Dashboard Exibe:**
```
/dashboard → Busca diet_plans e workout_plans → Exibe nas abas
```

## 🔧 **Passos para Corrigir:**

### **1. Execute o SQL:**
```sql
-- No Supabase SQL Editor, execute:
-- Arquivo: anamnese_compatible.sql
```

### **2. Teste a Anamnese:**
```
1. Acesse /anamnese
2. Preencha algumas seções
3. Clique em "Finalizar"
4. Deve salvar sem erro!
```

### **3. Verifique os Dados:**
```sql
-- No Supabase, execute para ver os dados:
SELECT id, user_id, data->>'nomeCompleto' as nome, status, created_at 
FROM anamnese 
ORDER BY created_at DESC;
```

## 📊 **Exemplo de Dados Salvos:**

Após executar a anamnese, os dados ficarão assim no Supabase:

```sql
-- Tabela: anamnese
id: uuid
user_id: uuid-do-usuario
data: {
  "nomeCompleto": "João Silva",
  "peso": "75.5",
  "altura": "175",
  "objetivo": "Ganhar massa muscular",
  // ... todos os outros campos
}
status: "pending"
created_at: timestamp
```

## 🎯 **Benefícios da Estrutura JSONB:**

### **Flexibilidade:**
- ✅ **Fácil de expandir** - Novos campos sem alterar tabela
- ✅ **Consultas poderosas** - PostgreSQL JSONB é muito eficiente
- ✅ **Compatível com IA** - Dados estruturados para processamento

### **Performance:**
- ✅ **Índices JSONB** - Consultas rápidas em campos específicos
- ✅ **Compressão automática** - Economia de espaço
- ✅ **Queries nativas** - Sem necessidade de parsing

## 🎉 **Resultado Final:**

Após executar `anamnese_compatible.sql`:
- ✅ **Anamnese funciona** sem erros
- ✅ **Dados salvos** corretamente no Supabase
- ✅ **Webhook enviado** para IA processar
- ✅ **Dashboard pronto** para exibir planos
- ✅ **Sistema completo** funcionando

**Execute o SQL e teste a anamnese - deve funcionar perfeitamente!** 🚀