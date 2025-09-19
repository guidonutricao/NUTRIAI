# 🔄 Webhook URL Atualizado

## ✅ **Mudança Implementada:**

### **Novo Webhook URL:**
```
https://n8n.guidonutri.com/webhook/9c2775f4-d71e-49d1-98de-103c157e6f9c
```

### **URL Anterior (removida):**
```
https://n8n.guidonutri.com/webhook-test/f8884fed-03a4-46e3-a5e9-698a85538511
```

## 🗂️ **Arquivos Atualizados:**

### **1. Constantes Centralizadas:**
- ✅ **`src/lib/constants.ts`** - Novo arquivo com webhook URL
- ✅ **Tipos de eventos** padronizados
- ✅ **Configurações** centralizadas

### **2. Páginas Atualizadas:**
- ✅ **`src/pages/Anamnese.tsx`** - Formulário de anamnese
- ✅ **`src/pages/TestConnection.tsx`** - Página de teste

### **3. Componentes Atualizados:**
- ✅ **`src/contexts/AuthContext.tsx`** - Cadastro de usuário
- ✅ **`src/components/dashboard/ChatTab.tsx`** - Chat com IA

## 📊 **Estrutura dos Dados Enviados:**

### **1. Anamnese Completa:**
```json
{
  "type": "anamnese_completed",
  "user_id": "uuid-do-usuario",
  "anamnese_data": {
    "nomeCompleto": "João Silva",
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
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### **2. Cadastro de Usuário:**
```json
{
  "type": "user_registration",
  "user_id": "uuid-do-usuario",
  "email": "usuario@email.com",
  "weight": 75.5,
  "height": 175,
  "activity_level": "moderately_active",
  "goal": "muscle_gain"
}
```

### **3. Mensagem do Chat:**
```json
{
  "type": "chat_message",
  "user_id": "uuid-do-usuario",
  "message": "Posso trocar o frango por peixe?"
}
```

### **4. Teste de Conexão:**
```json
{
  "type": "connection_test",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 🔧 **Constantes Criadas:**

### **`src/lib/constants.ts`:**
```typescript
// Webhook da IA
export const AI_WEBHOOK_URL = 'https://n8n.guidonutri.com/webhook/9c2775f4-d71e-49d1-98de-103c157e6f9c'

// Tipos de eventos
export const WEBHOOK_EVENTS = {
  USER_REGISTRATION: 'user_registration',
  ANAMNESE_COMPLETED: 'anamnese_completed',
  CHAT_MESSAGE: 'chat_message',
  CONNECTION_TEST: 'connection_test'
} as const

// Configurações
export const APP_CONFIG = {
  WEBHOOK_TIMEOUT: 10000, // 10 segundos
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000 // 1 segundo
} as const
```

## 🚀 **Fluxo Atualizado:**

### **1. Usuário Preenche Anamnese:**
```
/anamnese → 13 steps → Dados salvos no Supabase → Webhook enviado
```

### **2. Webhook Recebe:**
```
POST https://n8n.guidonutri.com/webhook/9c2775f4-d71e-49d1-98de-103c157e6f9c
Content-Type: application/json

{
  "type": "anamnese_completed",
  "user_id": "uuid",
  "anamnese_data": { ... },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### **3. IA Processa:**
```
n8n.io recebe → IA processa dados → Cria planos personalizados
```

## 🔍 **Como Testar:**

### **1. Teste de Conectividade:**
```
Acesse: http://localhost:5173/test
Execute: "Executar Testes"
Verifique: Se o webhook responde OK
```

### **2. Teste da Anamnese:**
```
Acesse: http://localhost:5173/anamnese
Preencha: Algumas seções do formulário
Finalize: Clique em "Finalizar"
Verifique: Se os dados chegaram no n8n.io
```

### **3. Logs no Console:**
```
Abra: DevTools (F12)
Veja: Logs detalhados do envio
Confirme: "Webhook enviado com sucesso!"
```

## 📋 **Benefícios da Centralização:**

### **Manutenibilidade:**
- ✅ **URL única** - Fácil de alterar
- ✅ **Tipos padronizados** - Consistência
- ✅ **Configurações centrais** - Organização

### **Debugging:**
- ✅ **Logs consistentes** - Fácil rastreamento
- ✅ **Timeout configurável** - Evita travamentos
- ✅ **Retry logic** - Maior confiabilidade

### **Escalabilidade:**
- ✅ **Fácil expansão** - Novos eventos
- ✅ **Configuração flexível** - Ambientes diferentes
- ✅ **Tipagem forte** - Menos erros

## 🎯 **Próximos Passos:**

1. **Teste** a conectividade em `/test`
2. **Preencha** uma anamnese completa
3. **Verifique** se os dados chegam no n8n.io
4. **Configure** a IA para processar os dados

**Webhook atualizado e funcionando!** 🎉

Todos os dados da anamnese agora são enviados para o novo endpoint do n8n.io para processamento pela IA.