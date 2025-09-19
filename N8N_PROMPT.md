# 🤖 Prompt para IA - Criação de Fluxo n8n

## 📋 **Prompt para Solicitar à IA:**

---

**Preciso que você crie um fluxo completo no n8n para processar dados de anamnese nutricional e gerar planos personalizados. Aqui estão os detalhes:**

## 🎯 **Objetivo do Fluxo:**
Receber dados de anamnese via webhook, processar com IA, e gerar planos alimentares e de treino personalizados.

## 📊 **Estrutura dos Dados Recebidos:**

### **Webhook URL:**
```
https://n8n.guidonutri.com/webhook/9c2775f4-d71e-49d1-98de-103c157e6f9c
```

### **Payload de Entrada (JSON):**
```json
{
  "type": "anamnese_completed",
  "user_id": "uuid-do-usuario",
  "anamnese_data": {
    "nomeCompleto": "João Silva",
    "dataNascimento": "1990-01-01",
    "idade": "33",
    "sexo": "masculino",
    "peso": "75.5",
    "altura": "175",
    "objetivo": "Ganhar massa muscular e definir o corpo",
    "maiorDificuldade": "Manter consistência na dieta",
    
    "endereco": {
      "rua": "Rua das Flores",
      "numero": "123",
      "cidade": "São Paulo",
      "estado": "SP"
    },
    
    "habitos_alimentares": {
      "restricaoAlimentar": "nenhuma",
      "alergiaIntolerancia": "lactose",
      "carboidratosPreferidos": "arroz, batata, aveia",
      "proteinasPreferidas": "frango, peixe, ovos",
      "frutasPreferidas": "banana, maçã, morango"
    },
    
    "refeicoes": [
      {
        "numero": 1,
        "horario": "07:00",
        "oQuecome": "Pão com café",
        "oQueGostaria": "Aveia com frutas"
      },
      {
        "numero": 2,
        "horario": "10:00",
        "oQuecome": "Biscoito",
        "oQueGostaria": "Iogurte com granola"
      }
    ],
    
    "estilo_vida": {
      "horarioTrabalho": "8h às 17h",
      "acordaHoras": "06:00",
      "dormeHoras": "22:00",
      "horasSono": "8",
      "litrosAgua": "2.5"
    },
    
    "treinos": {
      "atividadesFisicas": "Musculação 4x por semana",
      "horarioTreino": "18h às 19h",
      "treinaHaQuantoTempo": "2 anos",
      "divisaoTreino": "Push/Pull/Legs"
    },
    
    "saude": {
      "problemaSaude": "nenhum",
      "medicamentoContinuo": "nenhum",
      "suplementos": "Whey protein, creatina"
    }
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 🔄 **Fluxo Desejado no n8n:**

### **1. Webhook (Trigger)**
- Receber dados via POST
- Validar se `type === "anamnese_completed"`
- Extrair `user_id` e `anamnese_data`

### **2. Edit Fields (Organização dos Dados)**
Organize os dados em campos estruturados para facilitar o processamento:

```javascript
// Campos a serem criados/organizados:
{
  // Dados Básicos
  "user_id": "{{ $json.user_id }}",
  "nome": "{{ $json.anamnese_data.nomeCompleto }}",
  "idade": "{{ $json.anamnese_data.idade }}",
  "sexo": "{{ $json.anamnese_data.sexo }}",
  "peso": "{{ $json.anamnese_data.peso }}",
  "altura": "{{ $json.anamnese_data.altura }}",
  
  // Objetivo Principal
  "objetivo_principal": "{{ $json.anamnese_data.objetivo }}",
  "maior_dificuldade": "{{ $json.anamnese_data.maiorDificuldade }}",
  
  // Preferências Alimentares
  "restricoes": "{{ $json.anamnese_data.habitos_alimentares.restricaoAlimentar }}",
  "alergias": "{{ $json.anamnese_data.habitos_alimentares.alergiaIntolerancia }}",
  "carboidratos_preferidos": "{{ $json.anamnese_data.habitos_alimentares.carboidratosPreferidos }}",
  "proteinas_preferidas": "{{ $json.anamnese_data.habitos_alimentares.proteinasPreferidas }}",
  "frutas_preferidas": "{{ $json.anamnese_data.habitos_alimentares.frutasPreferidas }}",
  
  // Rotina Atual
  "horario_trabalho": "{{ $json.anamnese_data.estilo_vida.horarioTrabalho }}",
  "horario_acordar": "{{ $json.anamnese_data.estilo_vida.acordaHoras }}",
  "horario_dormir": "{{ $json.anamnese_data.estilo_vida.dormeHoras }}",
  "horas_sono": "{{ $json.anamnese_data.estilo_vida.horasSono }}",
  "consumo_agua": "{{ $json.anamnese_data.estilo_vida.litrosAgua }}",
  
  // Treino Atual
  "atividades_fisicas": "{{ $json.anamnese_data.treinos.atividadesFisicas }}",
  "horario_treino": "{{ $json.anamnese_data.treinos.horarioTreino }}",
  "experiencia_treino": "{{ $json.anamnese_data.treinos.treinaHaQuantoTempo }}",
  "divisao_atual": "{{ $json.anamnese_data.treinos.divisaoTreino }}",
  
  // Refeições Atuais (array processado)
  "refeicoes_atuais": "{{ $json.anamnese_data.refeicoes }}",
  
  // Saúde
  "problemas_saude": "{{ $json.anamnese_data.saude.problemaSaude }}",
  "medicamentos": "{{ $json.anamnese_data.saude.medicamentoContinuo }}",
  "suplementos_atuais": "{{ $json.anamnese_data.saude.suplementos }}",
  
  // Metadados
  "timestamp": "{{ $json.timestamp }}",
  "data_processamento": "{{ new Date().toISOString() }}"
}
```

### **3. Próximos Nós Sugeridos:**
Após o Edit Fields, adicione:

1. **OpenAI/ChatGPT Node** - Para gerar plano alimentar
2. **OpenAI/ChatGPT Node** - Para gerar plano de treino  
3. **HTTP Request** - Para salvar planos no Supabase
4. **Webhook Response** - Para confirmar processamento

## 🎯 **Prompts para IA (Sugestões):**

### **Para Plano Alimentar:**
```
Com base nos dados da anamnese:
- Nome: {{ $json.nome }}
- Objetivo: {{ $json.objetivo_principal }}
- Peso: {{ $json.peso }}kg, Altura: {{ $json.altura }}cm
- Restrições: {{ $json.restricoes }}
- Preferências: {{ $json.carboidratos_preferidos }}, {{ $json.proteinas_preferidas }}
- Rotina: {{ $json.horario_trabalho }}

Crie um plano alimentar detalhado com:
1. Cálculo de macros (proteína, carboidrato, gordura)
2. 6 refeições com horários
3. Lista de alimentos específicos
4. Quantidades em gramas
5. Suplementação recomendada

Retorne em formato JSON estruturado.
```

### **Para Plano de Treino:**
```
Com base nos dados da anamnese:
- Objetivo: {{ $json.objetivo_principal }}
- Experiência: {{ $json.experiencia_treino }}
- Horário disponível: {{ $json.horario_treino }}
- Divisão atual: {{ $json.divisao_atual }}

Crie um plano de treino com:
1. Divisão semanal (4-5 dias)
2. Exercícios específicos por dia
3. Séries, repetições e descanso
4. Progressão sugerida
5. Observações técnicas

Retorne em formato JSON estruturado.
```

## 📤 **Formato de Saída Esperado:**

```json
{
  "success": true,
  "user_id": "uuid-do-usuario",
  "plano_alimentar": {
    "calorias_diarias": 2800,
    "proteinas": 180,
    "carboidratos": 350,
    "gorduras": 90,
    "refeicoes": [
      {
        "nome": "Café da Manhã",
        "horario": "07:00",
        "alimentos": [
          {
            "nome": "Aveia em flocos",
            "quantidade": "50g",
            "calorias": 190
          }
        ]
      }
    ]
  },
  "plano_treino": {
    "dias_por_semana": 4,
    "treinos": [
      {
        "dia": "Segunda-feira",
        "foco": "Peito e Tríceps",
        "exercicios": [
          {
            "nome": "Supino reto",
            "series": 4,
            "repeticoes": "8-12"
          }
        ]
      }
    ]
  },
  "processado_em": "2024-01-15T10:35:00.000Z"
}
```

## ⚙️ **Configurações Importantes:**

1. **Timeout**: Configure 30-60 segundos para processamento IA
2. **Error Handling**: Adicione tratamento de erros
3. **Logging**: Ative logs para debug
4. **Rate Limiting**: Configure limites se necessário

**Crie este fluxo no n8n com foco na organização dos dados no Edit Fields e prepare para integração com IA para geração dos planos personalizados.**

---

## 🔧 **Instruções Adicionais:**

- Use o Edit Fields para estruturar TODOS os campos da anamnese
- Mantenha a estrutura JSON limpa e organizada  
- Prepare os dados para fácil consumo pela IA
- Adicione validações básicas nos dados recebidos
- Configure respostas de erro apropriadas

**Este fluxo será a base para processar anamneses e gerar planos personalizados automaticamente.**