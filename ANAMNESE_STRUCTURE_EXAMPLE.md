# 📊 Estrutura da Tabela Anamnese Atualizada

## 🗄️ **Nova Estrutura da Tabela:**

### **Colunas Principais:**
```sql
-- Metadados
id UUID PRIMARY KEY
user_id UUID REFERENCES auth.users(id)
status TEXT DEFAULT 'pending'
created_at TIMESTAMP
updated_at TIMESTAMP

-- Dados Básicos (colunas específicas)
nome_completo TEXT
data_nascimento DATE
idade INTEGER
sexo TEXT
cpf TEXT
telefone TEXT
email TEXT
instagram TEXT

-- Medidas
peso DECIMAL(5,2)
altura INTEGER
cintura DECIMAL(5,2)
quadril DECIMAL(5,2)

-- Objetivos
objetivo TEXT
onde_conheceu TEXT
maior_dificuldade TEXT

-- Histórico
ja_nutricionista BOOLEAN
o_que_funcionou TEXT

-- Dados Complexos (JSONB)
endereco JSONB
habitos_alimentares JSONB
estilo_vida JSONB
saude JSONB
saude_mulher JSONB
hormonios JSONB
refeicoes_atuais JSONB
treinos JSONB
observacoes JSONB

-- Outros
indicacoes TEXT
data_preenchimento DATE

-- Compatibilidade (mantém coluna original)
data JSONB
```

## 📋 **Exemplo de Dados Armazenados:**

### **Colunas Específicas:**
```sql
nome_completo: "João Silva"
idade: 33
sexo: "masculino"
peso: 75.5
altura: 175
objetivo: "Ganhar massa muscular e definir o corpo"
maior_dificuldade: "Manter consistência na dieta"
email: "joao@email.com"
telefone: "+55 11 99999-9999"
```

### **JSONB - Hábitos Alimentares:**
```json
{
  "restricaoAlimentar": "nenhuma",
  "alergiaIntolerancia": "lactose",
  "alimentosNaoGosta": "brócolis, couve-flor",
  "carboidratosPreferidos": "arroz, batata, aveia",
  "proteinasPreferidas": "frango, peixe, ovos",
  "frutasPreferidas": "banana, maçã, morango",
  "alimentosFazQuestao": "chocolate amargo",
  "apetite": "normal",
  "horarioMaisFome": "manhã",
  "mastigacao": "normal",
  "litrosAgua": "2.5",
  "alimentacaoFinalSemana": "mais flexível"
}
```

### **JSONB - Estilo de Vida:**
```json
{
  "fuma": "nao",
  "cigarrosPorDia": "",
  "bebidaAlcoolica": "socialmente",
  "moraComQuantas": "3",
  "quemFazCompras": "eu mesmo",
  "habitoCozinhar": "sim",
  "levarRefeicaoTrabalho": "sim",
  "pesarRefeicoes": "sim",
  "horarioEstudo": "",
  "horarioTrabalho": "8h às 17h",
  "trabalhaPeOuSentado": "sentado",
  "tempoEmPe": "2 horas",
  "acordaHoras": "06:00",
  "dormeHoras": "22:00",
  "horasSono": "8",
  "qualidadeSono": "boa",
  "remedioSono": "nao",
  "habitoCafe": "sim",
  "cafeComAcucar": "nao",
  "quantoAcucar": "",
  "cafeAdocante": "sim"
}
```

### **JSONB - Treinos:**
```json
{
  "atividadesFisicas": "Musculação 4x por semana",
  "horarioTreino": "18h às 19h",
  "treinaHaQuantoTempo": "2 anos",
  "horasPorDia": "1.5",
  "musculacaoVezesSemana": "4",
  "disponibilidadeTreino": "4",
  "treinoJejum": "nunca tentei",
  "treinoJejumAtual": "nao",
  "recuperacao": "boa",
  "divisaoTreino": "Push/Pull/Legs",
  "exerciciosPorGrupo": "4-5",
  "seriesPorExercicio": "3-4",
  "repeticoesPorSerie": "8-12",
  "grupoMuscularPrioridade": "peito e braços",
  "lesoes": "nenhuma",
  "aerobicoDias": "2",
  "tempoAerobico": "20 minutos",
  "aerobicoPreferido": "esteira"
}
```

### **JSONB - Refeições Atuais:**
```json
[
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
  },
  {
    "numero": 3,
    "horario": "12:30",
    "oQuecome": "Arroz, feijão, carne",
    "oQueGostaria": "Arroz, frango, salada"
  }
]
```

### **JSONB - Saúde:**
```json
{
  "problemaSaude": "nenhum",
  "medicamentoContinuo": "nenhum",
  "habitoIntestinal": "normal",
  "habitoUrinario": "normal",
  "suplementos": "Whey protein, creatina"
}
```

## 🔍 **Consultas Úteis:**

### **1. Buscar por Objetivo:**
```sql
SELECT nome_completo, objetivo, peso, altura 
FROM anamnese 
WHERE objetivo ILIKE '%massa%';
```

### **2. Buscar por Restrições:**
```sql
SELECT nome_completo, habitos_alimentares->>'restricaoAlimentar' as restricoes
FROM anamnese 
WHERE habitos_alimentares->>'restricaoAlimentar' != 'nenhuma';
```

### **3. Buscar por Atividade Física:**
```sql
SELECT nome_completo, treinos->>'atividadesFisicas' as atividades
FROM anamnese 
WHERE treinos->>'atividadesFisicas' ILIKE '%musculação%';
```

### **4. View Simplificada:**
```sql
SELECT * FROM anamnese_completa 
WHERE objetivo ILIKE '%emagrecimento%'
ORDER BY created_at DESC;
```

### **5. Dados para IA:**
```sql
SELECT get_anamnese_for_ai('user-uuid-here');
```

## 🎯 **Benefícios da Nova Estrutura:**

### **Performance:**
- ✅ **Colunas específicas** - Consultas rápidas em dados principais
- ✅ **Índices otimizados** - Busca eficiente
- ✅ **JSONB indexado** - Consultas rápidas em dados complexos

### **Flexibilidade:**
- ✅ **JSONB para dados complexos** - Fácil expansão
- ✅ **Trigger automático** - Extração automática de dados
- ✅ **Compatibilidade** - Mantém coluna `data` original

### **Facilidade de Uso:**
- ✅ **View simplificada** - Consultas fáceis
- ✅ **Função para IA** - Dados estruturados
- ✅ **Consultas SQL** - Acesso direto aos dados

## 🚀 **Como Usar:**

### **1. Execute o SQL:**
```sql
-- Execute: update_anamnese_table.sql
-- Atualiza a estrutura da tabela
```

### **2. Teste com Dados:**
```sql
-- Os dados existentes serão automaticamente organizados
-- Novos dados serão extraídos automaticamente
```

### **3. Use as Consultas:**
```sql
-- Use a view anamnese_completa para relatórios
-- Use get_anamnese_for_ai() para dados estruturados
```

**Estrutura completa e otimizada para armazenar todos os dados da anamnese!** 🎉