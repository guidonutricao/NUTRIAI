# 🔄 Webhook Atualizado - Estrutura Corrigida

## ✅ **Webhook URL Atual:**
```
https://n8n.guidonutri.com/webhook/9c2775f4-d71e-49d1-98de-103c157e6f9c
```

## 🗂️ **Estrutura de Dados Atualizada:**

### **1. Anamnese Completa (Estrutura Corrigida):**
```json
{
  "type": "anamnese_completed",
  "user_id": "uuid-do-usuario",
  "anamnese_data": {
    // ===== DADOS BÁSICOS (TEXT) =====
    "nomeCompleto": "João Silva",
    "idade": "30",
    "sexo": "masculino",
    "peso": "75.5",
    "altura": "175",
    "cpf": "123.456.789-00",
    "telefone": "(11) 99999-9999",
    "email": "joao@email.com",
    "instagram": "@joaosilva",
    
    // ===== OBJETIVOS (TEXT) =====
    "objetivo": "Ganhar massa muscular",
    "ondeConheceu": "Instagram",
    "maiorDificuldade": "Falta de tempo para cozinhar",
    "oQueFuncionou": "Treino de musculação",
    "jaNutricionista": "sim",
    "indicacoes": "Amigo recomendou",
    
    // ===== ENDEREÇO (JSONB) =====
    "endereco": {
      "rua": "Rua das Flores",
      "numero": "123",
      "complemento": "Apto 45",
      "bairro": "Centro",
      "cidade": "São Paulo",
      "estado": "SP",
      "cep": "01234-567"
    },
    
    // ===== HÁBITOS ALIMENTARES (JSONB) =====
    "habitos_alimentares": {
      "restricaoAlimentar": "nenhuma",
      "alergiaIntolerancia": "lactose",
      "alimentosNaoGosta": "brócolis, couve-flor",
      "alimentosPreferidos": "frango, arroz, batata",
      "carboidratosPreferidos": "arroz, batata doce, aveia",
      "proteinasPreferidas": "frango, ovos, whey",
      "gordurasPreferidas": "azeite, castanhas",
      "vegetaisPreferidos": "alface, tomate, cenoura",
      "frutasPreferidas": "banana, maçã, morango",
      "temperoPreferido": "alho, cebola, orégano",
      "docesSalgados": "doces",
      "comidasFavoritas": "pizza, hambúrguer",
      "bebidasPreferidas": "água, suco natural"
    },
    
    // ===== ESTILO DE VIDA (JSONB) =====
    "estilo_vida": {
      "horarioTrabalho": "08:00 às 18:00",
      "acordaHoras": "06:30",
      "dormeHoras": "23:00",
      "horasSono": "7-8 horas",
      "qualidadeSono": "boa",
      "nivelStress": "médio",
      "litrosAgua": "2-3 litros",
      "bebidaAlcoolica": "socialmente",
      "frequenciaAlcool": "fins de semana",
      "tabagismo": "não",
      "rotinaSemana": "trabalho e academia",
      "rotinaFimSemana": "descanso e lazer"
    },
    
    // ===== SAÚDE (JSONB) =====
    "saude": {
      "problemaSaude": "nenhum",
      "medicamentoContinuo": "nenhum",
      "suplementos": "whey protein, creatina",
      "cirurgias": "nenhuma",
      "lesoes": "nenhuma",
      "examesSangue": "normais",
      "pressaoArterial": "normal",
      "colesterol": "normal",
      "diabetes": "não",
      "problemasDigestivos": "nenhum",
      "outrosProblemas": "nenhum"
    },
    
    // ===== SAÚDE DA MULHER (JSONB) =====
    "saude_mulher": {
      "cicloMenstrual": "regular",
      "anticoncepcional": "sim",
      "gravidez": "não",
      "amamentacao": "não",
      "menopausa": "não",
      "tpm": "leve",
      "outrasCondicoes": "nenhuma"
    },
    
    // ===== HORMÔNIOS (JSONB) =====
    "hormonios": {
      "problemasHormonais": "nenhum",
      "tireoide": "normal",
      "insulina": "normal",
      "cortisol": "normal",
      "testosterona": "normal",
      "outrosHormonios": "normais"
    },
    
    // ===== REFEIÇÕES ATUAIS (JSONB ARRAY) =====
    "refeicoes": [
      {
        "numero": 1,
        "nome": "Café da manhã",
        "horario": "07:00",
        "oQuecome": "Pão com manteiga e café",
        "oQueGostaria": "Aveia com frutas e whey",
        "local": "casa",
        "observacoes": "sempre com pressa"
      },
      {
        "numero": 2,
        "nome": "Lanche da manhã",
        "horario": "10:00",
        "oQuecome": "Biscoito e café",
        "oQueGostaria": "Fruta com castanhas",
        "local": "trabalho",
        "observacoes": "opções limitadas"
      },
      {
        "numero": 3,
        "nome": "Almoço",
        "horario": "12:30",
        "oQuecome": "Arroz, feijão, carne e salada",
        "oQueGostaria": "Mais variedade de proteínas",
        "local": "restaurante",
        "observacoes": "sempre o mesmo cardápio"
      }
    ],
    
    // ===== TREINOS (JSONB) =====
    "treinos": {
      "atividadesFisicas": "musculação, caminhada",
      "frequenciaSemanal": "5x por semana",
      "duracaoTreino": "60 minutos",
      "horarioTreino": "18:30",
      "localTreino": "academia",
      "treinaHaQuantoTempo": "2 anos",
      "objetivoTreino": "hipertrofia",
      "limitacoes": "nenhuma",
      "exerciciosPreferidos": "supino, agachamento",
      "exerciciosEvitar": "nenhum"
    },
    
    // ===== OBSERVAÇÕES (JSONB) =====
    "observacoes": {
      "expectativas": "Ganhar 5kg de massa muscular",
      "motivacao": "Melhorar saúde e autoestima",
      "desafios": "Falta de tempo para cozinhar",
      "suporte": "Família apoia",
      "outrasInformacoes": "Disponível para mudanças"
    }
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 🔧 **Mudanças Importantes:**

### **1. Campos como TEXT (não mais conversões):**
- ✅ `idade`: "30" (não mais INTEGER)
- ✅ `peso`: "75.5" (não mais DECIMAL)  
- ✅ `altura`: "175" (não mais INTEGER)
- ✅ `jaNutricionista`: "sim" (não mais BOOLEAN)

### **2. Estrutura JSONB Mantida:**
- ✅ `endereco`: Objeto completo
- ✅ `habitos_alimentares`: Preferências detalhadas
- ✅ `estilo_vida`: Rotina completa
- ✅ `saude`: Informações médicas
- ✅ `refeicoes`: Array de refeições

### **3. Compatibilidade Total:**
- ✅ **Sem erros de conversão** - Aceita qualquer formato
- ✅ **Flexível** - "sim", "não", "true", "false"
- ✅ **Expansível** - Fácil adicionar novos campos

## 📊 **Outros Tipos de Eventos:**

### **2. Cadastro de Usuário:**
```json
{
  "type": "user_registration",
  "user_id": "uuid-do-usuario",
  "email": "usuario@email.com",
  "weight": "75.5",
  "height": "175",
  "activity_level": "moderately_active",
  "goal": "muscle_gain",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### **3. Mensagem do Chat:**
```json
{
  "type": "chat_message",
  "user_id": "uuid-do-usuario",
  "message": "Posso trocar o frango por peixe?",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### **4. Teste de Conexão:**
```json
{
  "type": "connection_test",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "status": "ok"
}
```

## 🚀 **Processamento no N8N:**

### **1. Recebimento:**
```javascript
// N8N recebe o webhook
const anamneseData = $json.anamnese_data;

// Dados básicos (já como string)
const nome = anamneseData.nomeCompleto;
const idade = parseInt(anamneseData.idade); // Converte quando necessário
const peso = parseFloat(anamneseData.peso);
const jaNutricionista = anamneseData.jaNutricionista === 'sim';

// Dados complexos (já como objeto)
const habitos = anamneseData.habitos_alimentares;
const refeicoes = anamneseData.refeicoes;
```

### **2. Processamento IA:**
```javascript
// Criar prompt para IA
const prompt = `
Usuário: ${nome}, ${idade} anos, ${peso}kg
Objetivo: ${anamneseData.objetivo}
Restrições: ${habitos.restricaoAlimentar}
Preferências: ${habitos.alimentosPreferidos}

Refeições atuais:
${refeicoes.map(r => `${r.horario}: ${r.oQuecome}`).join('\n')}

Crie um plano nutricional personalizado.
`;
```

## 🔍 **Como Testar:**

### **1. Teste Local:**
```bash
# Executar aplicação
npm run dev

# Acessar teste
http://localhost:5173/test

# Preencher anamnese
http://localhost:5173/anamnese
```

### **2. Verificar Webhook:**
```bash
# Logs do N8N
# Verificar se dados chegaram corretamente
# Confirmar estrutura JSON
```

## 📋 **Vantagens da Nova Estrutura:**

### **Robustez:**
- ✅ **Sem erros de conversão** - Tudo como TEXT
- ✅ **Flexível** - Aceita vários formatos
- ✅ **Compatível** - Funciona com dados existentes

### **Processamento:**
- ✅ **IA recebe dados limpos** - Estrutura consistente
- ✅ **Conversões no N8N** - Quando necessário
- ✅ **Dados ricos** - Informações completas

### **Manutenção:**
- ✅ **Fácil debug** - Dados visíveis
- ✅ **Expansível** - Novos campos simples
- ✅ **Testável** - Estrutura previsível

## 🎯 **Status Atual:**

- ✅ **Webhook URL**: Atualizado
- ✅ **Estrutura**: Corrigida (sem erros boolean)
- ✅ **Dados**: Completos e estruturados
- ✅ **Compatibilidade**: Total com N8N
- ✅ **Testes**: Prontos para execução

**Webhook atualizado e pronto para receber dados da anamnese corrigida!** 🎉