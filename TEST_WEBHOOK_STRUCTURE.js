// =====================================================
// TESTE DO WEBHOOK - ESTRUTURA ATUALIZADA
// =====================================================

const WEBHOOK_URL = 'https://n8n.guidonutri.com/webhook/9c2775f4-d71e-49d1-98de-103c157e6f9c';

// Dados de teste com a nova estrutura (campos como TEXT)
const testData = {
  type: 'anamnese_completed',
  user_id: 'test-user-123',
  anamnese_data: {
    // Dados básicos como TEXT (sem conversões problemáticas)
    nomeCompleto: 'João Silva Teste',
    idade: '30',                    // TEXT (não INTEGER)
    sexo: 'masculino',
    peso: '75.5',                   // TEXT (não DECIMAL)
    altura: '175',                  // TEXT (não INTEGER)
    cpf: '123.456.789-00',
    telefone: '(11) 99999-9999',
    email: 'joao.teste@email.com',
    instagram: '@joaoteste',
    
    // Objetivos
    objetivo: 'Ganhar massa muscular',
    ondeConheceu: 'Instagram',
    maiorDificuldade: 'Falta de tempo para cozinhar',
    oQueFuncionou: 'Treino de musculação',
    jaNutricionista: 'sim',         // TEXT (não BOOLEAN)
    indicacoes: 'Amigo recomendou',
    
    // Endereço (JSONB)
    endereco: {
      rua: 'Rua das Flores',
      numero: '123',
      complemento: 'Apto 45',
      bairro: 'Centro',
      cidade: 'São Paulo',
      estado: 'SP',
      cep: '01234-567'
    },
    
    // Hábitos alimentares (JSONB)
    habitos_alimentares: {
      restricaoAlimentar: 'nenhuma',
      alergiaIntolerancia: 'lactose',
      alimentosNaoGosta: 'brócolis, couve-flor',
      alimentosPreferidos: 'frango, arroz, batata',
      carboidratosPreferidos: 'arroz, batata doce, aveia',
      proteinasPreferidas: 'frango, ovos, whey',
      gordurasPreferidas: 'azeite, castanhas',
      vegetaisPreferidos: 'alface, tomate, cenoura',
      frutasPreferidas: 'banana, maçã, morango',
      temperoPreferido: 'alho, cebola, orégano',
      docesSalgados: 'doces',
      comidasFavoritas: 'pizza, hambúrguer',
      bebidasPreferidas: 'água, suco natural'
    },
    
    // Estilo de vida (JSONB)
    estilo_vida: {
      horarioTrabalho: '08:00 às 18:00',
      acordaHoras: '06:30',
      dormeHoras: '23:00',
      horasSono: '7-8 horas',
      qualidadeSono: 'boa',
      nivelStress: 'médio',
      litrosAgua: '2-3 litros',
      bebidaAlcoolica: 'socialmente',
      frequenciaAlcool: 'fins de semana',
      tabagismo: 'não',
      rotinaSemana: 'trabalho e academia',
      rotinaFimSemana: 'descanso e lazer'
    },
    
    // Saúde (JSONB)
    saude: {
      problemaSaude: 'nenhum',
      medicamentoContinuo: 'nenhum',
      suplementos: 'whey protein, creatina',
      cirurgias: 'nenhuma',
      lesoes: 'nenhuma',
      examesSangue: 'normais',
      pressaoArterial: 'normal',
      colesterol: 'normal',
      diabetes: 'não',
      problemasDigestivos: 'nenhum',
      outrosProblemas: 'nenhum'
    },
    
    // Refeições (JSONB Array)
    refeicoes: [
      {
        numero: 1,
        nome: 'Café da manhã',
        horario: '07:00',
        oQuecome: 'Pão com manteiga e café',
        oQueGostaria: 'Aveia com frutas e whey',
        local: 'casa',
        observacoes: 'sempre com pressa'
      },
      {
        numero: 2,
        nome: 'Lanche da manhã',
        horario: '10:00',
        oQuecome: 'Biscoito e café',
        oQueGostaria: 'Fruta com castanhas',
        local: 'trabalho',
        observacoes: 'opções limitadas'
      },
      {
        numero: 3,
        nome: 'Almoço',
        horario: '12:30',
        oQuecome: 'Arroz, feijão, carne e salada',
        oQueGostaria: 'Mais variedade de proteínas',
        local: 'restaurante',
        observacoes: 'sempre o mesmo cardápio'
      }
    ],
    
    // Treinos (JSONB)
    treinos: {
      atividadesFisicas: 'musculação, caminhada',
      frequenciaSemanal: '5x por semana',
      duracaoTreino: '60 minutos',
      horarioTreino: '18:30',
      localTreino: 'academia',
      treinaHaQuantoTempo: '2 anos',
      objetivoTreino: 'hipertrofia',
      limitacoes: 'nenhuma',
      exerciciosPreferidos: 'supino, agachamento',
      exerciciosEvitar: 'nenhum'
    },
    
    // Observações (JSONB)
    observacoes: {
      expectativas: 'Ganhar 5kg de massa muscular',
      motivacao: 'Melhorar saúde e autoestima',
      desafios: 'Falta de tempo para cozinhar',
      suporte: 'Família apoia',
      outrasInformacoes: 'Disponível para mudanças'
    }
  },
  timestamp: new Date().toISOString()
};

// Função para testar o webhook
async function testWebhook() {
  console.log('🚀 Testando webhook com estrutura atualizada...');
  console.log('URL:', WEBHOOK_URL);
  
  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(testData)
    });
    
    console.log('📊 Status:', response.status);
    console.log('📊 Status Text:', response.statusText);
    
    if (response.ok) {
      const result = await response.text();
      console.log('✅ Webhook enviado com sucesso!');
      console.log('📄 Resposta:', result);
    } else {
      console.log('❌ Webhook falhou');
      const error = await response.text();
      console.log('📄 Erro:', error);
    }
    
  } catch (error) {
    console.error('❌ Erro na requisição:', error);
  }
}

// Executar teste
testWebhook();

// =====================================================
// COMO USAR ESTE TESTE:
// =====================================================
// 
// 1. Node.js:
//    node TEST_WEBHOOK_STRUCTURE.js
//
// 2. Browser Console:
//    Copie e cole o código no console do navegador
//
// 3. Verificar N8N:
//    Acesse n8n.guidonutri.com e verifique se os dados chegaram
//
// =====================================================
// ESTRUTURA ENVIADA:
// =====================================================
//
// ✅ Campos TEXT: idade, peso, altura, jaNutricionista
// ✅ Campos JSONB: endereco, habitos_alimentares, etc.
// ✅ Array JSONB: refeicoes
// ✅ Timestamp: ISO string
// ✅ User ID: UUID de teste
//
// =====================================================