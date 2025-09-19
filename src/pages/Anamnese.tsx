import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { AI_WEBHOOK_URL, WEBHOOK_EVENTS } from '@/lib/constants'
import { ArrowLeft, ArrowRight, CheckCircle, FileText } from 'lucide-react'

interface AnamneseData {
  // Informações Pessoais
  nomeCompleto: string
  dataNascimento: string
  idade: string
  sexo: string
  cpf: string
  telefone: string
  email: string
  instagram: string
  endereco: {
    rua: string
    numero: string
    bairro: string
    cidade: string
    estado: string
    cep: string
  }
  
  // Medidas e Objetivos
  peso: string
  altura: string
  cintura: string
  quadril: string
  objetivo: string
  ondeConheceu: string
  
  // Histórico e Dificuldades
  jaNutricionista: string
  oQueFuncionou: string
  maiorDificuldade: string
  
  // Hábitos Alimentares
  restricaoAlimentar: string
  alergiaIntolerancia: string
  alimentosNaoGosta: string
  problemaAlimentos: string
  carboidratosPreferidos: string
  proteinasPreferidas: string
  frutasPreferidas: string
  alimentosFazQuestao: string
  apetite: string
  horarioMaisFome: string
  mastigacao: string
  litrosAgua: string
  alimentacaoFinalSemana: string
  
  // Estilo de Vida
  fuma: string
  cigarrosPorDia: string
  bebidaAlcoolica: string
  moraComQuantas: string
  quemFazCompras: string
  habitoCozinhar: string
  levarRefeicaoTrabalho: string
  pesarRefeicoes: string
  horarioEstudo: string
  horarioTrabalho: string
  trabalhaPeOuSentado: string
  tempoEmPe: string
  acordaHoras: string
  dormeHoras: string
  horasSono: string
  qualidadeSono: string
  remedioSono: string
  habitoCafe: string
  cafeComAcucar: string
  quantoAcucar: string
  cafeAdocante: string
  
  // Saúde
  problemaSaude: string
  medicamentoContinuo: string
  habitoIntestinal: string
  habitoUrinario: string
  suplementos: string
  
  // Saúde da Mulher
  cicloMenstrual: string
  ultimaMenstruacao: string
  tpm: string
  metodoContraceptivo: string
  
  // Hormônios
  usoHormonal: string
  dosagemTempo: string
  protocoloAtual: string
  interesseHormonal: string
  
  // Rotina Alimentar Atual
  refeicoes: Array<{
    numero: number
    oQuecome: string
    oQueGostaria: string
    horario: string
  }>
  
  // Treinos
  atividadesFisicas: string
  horarioTreino: string
  treinaHaQuantoTempo: string
  horasPorDia: string
  musculacaoVezesSemana: string
  disponibilidadeTreino: string
  treinoJejum: string
  treinoJejumAtual: string
  recuperacao: string
  divisaoTreino: string
  exerciciosPorGrupo: string
  seriesPorExercicio: string
  repeticoesPorSerie: string
  grupoMuscularPrioridade: string
  lesoes: string
  aerobicoDias: string
  tempoAerobico: string
  aerobicoPreferido: string
  
  // Observações
  observacaoAlimentar: string
  observacaoTreino: string
  
  // Indicação
  indicacoes: string
  
  // Data
  dataPreenchimento: string
}

const initialData: AnamneseData = {
  nomeCompleto: '', dataNascimento: '', idade: '', sexo: '', cpf: '', telefone: '', email: '', instagram: '',
  endereco: { rua: '', numero: '', bairro: '', cidade: '', estado: '', cep: '' },
  peso: '', altura: '', cintura: '', quadril: '', objetivo: '', ondeConheceu: '',
  jaNutricionista: '', oQueFuncionou: '', maiorDificuldade: '',
  restricaoAlimentar: '', alergiaIntolerancia: '', alimentosNaoGosta: '', problemaAlimentos: '',
  carboidratosPreferidos: '', proteinasPreferidas: '', frutasPreferidas: '', alimentosFazQuestao: '',
  apetite: '', horarioMaisFome: '', mastigacao: '', litrosAgua: '', alimentacaoFinalSemana: '',
  fuma: '', cigarrosPorDia: '', bebidaAlcoolica: '', moraComQuantas: '', quemFazCompras: '',
  habitoCozinhar: '', levarRefeicaoTrabalho: '', pesarRefeicoes: '', horarioEstudo: '',
  horarioTrabalho: '', trabalhaPeOuSentado: '', tempoEmPe: '', acordaHoras: '', dormeHoras: '',
  horasSono: '', qualidadeSono: '', remedioSono: '', habitoCafe: '', cafeComAcucar: '',
  quantoAcucar: '', cafeAdocante: '',
  problemaSaude: '', medicamentoContinuo: '', habitoIntestinal: '', habitoUrinario: '', suplementos: '',
  cicloMenstrual: '', ultimaMenstruacao: '', tpm: '', metodoContraceptivo: '',
  usoHormonal: '', dosagemTempo: '', protocoloAtual: '', interesseHormonal: '',
  refeicoes: Array.from({ length: 6 }, (_, i) => ({ numero: i + 1, oQuecome: '', oQueGostaria: '', horario: '' })),
  atividadesFisicas: '', horarioTreino: '', treinaHaQuantoTempo: '', horasPorDia: '',
  musculacaoVezesSemana: '', disponibilidadeTreino: '', treinoJejum: '', treinoJejumAtual: '',
  recuperacao: '', divisaoTreino: '', exerciciosPorGrupo: '', seriesPorExercicio: '',
  repeticoesPorSerie: '', grupoMuscularPrioridade: '', lesoes: '', aerobicoDias: '',
  tempoAerobico: '', aerobicoPreferido: '',
  observacaoAlimentar: '', observacaoTreino: '', indicacoes: '', dataPreenchimento: ''
}

export default function Anamnese() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<AnamneseData>(initialData)
  const [loading, setLoading] = useState(false)
  
  const totalSteps = 13
  const progress = (currentStep / totalSteps) * 100

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const updateNestedData = (parent: string, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent as keyof AnamneseData] as any,
        [field]: value
      }
    }))
  }

  const updateRefeicao = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      refeicoes: prev.refeicoes.map((ref, i) => 
        i === index ? { ...ref, [field]: value } : ref
      )
    }))
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setLoading(true)
    
    try {
      // Verificar se o usuário está autenticado
      const { data: { user }, error: authError } = await supabase.auth.getUser()
      
      if (authError) {
        throw new Error(`Erro de autenticação: ${authError.message}`)
      }
      
      if (!user) {
        throw new Error('Usuário não autenticado. Faça login novamente.')
      }

      console.log('Salvando anamnese para usuário:', user.id)
      
      // Preparar dados para salvar
      const anamneseData = {
        user_id: user.id,
        data: formData,
        status: 'pending'
      }

      console.log('Dados da anamnese:', anamneseData)

      // Salvar no Supabase com timeout
      const savePromise = supabase
        .from('anamnese')
        .insert([anamneseData])

      // Timeout de 10 segundos
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Timeout: Operação demorou muito')), 10000)
      )

      const { error: insertError } = await Promise.race([savePromise, timeoutPromise]) as any

      if (insertError) {
        console.error('Erro ao inserir no Supabase:', insertError)
        throw new Error(`Erro ao salvar: ${insertError.message}`)
      }

      console.log('Anamnese salva com sucesso!')
      toast.success('Anamnese salva com sucesso!')

      // Tentar enviar para webhook (não bloquear se falhar)
      try {
        console.log('Enviando para webhook...')
        
        const webhookResponse = await fetch(AI_WEBHOOK_URL, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            type: WEBHOOK_EVENTS.ANAMNESE_COMPLETED,
            user_id: user.id,
            anamnese_data: formData,
            timestamp: new Date().toISOString()
          })
        })

        if (webhookResponse.ok) {
          console.log('Webhook enviado com sucesso!')
          toast.success('Dados enviados para processamento da IA!')
        } else {
          console.warn('Webhook falhou, mas anamnese foi salva')
          toast.info('Anamnese salva! Processamento da IA será feito em breve.')
        }
      } catch (webhookError) {
        console.warn('Erro no webhook (não crítico):', webhookError)
        toast.info('Anamnese salva! Processamento da IA será feito em breve.')
      }

      // Aguardar um pouco antes de redirecionar
      setTimeout(() => {
        window.location.href = '/dashboard'
      }, 2000)
      
    } catch (error: any) {
      console.error('Erro completo:', error)
      
      // Mensagens de erro mais específicas
      let errorMessage = 'Erro desconhecido'
      
      if (error.message.includes('fetch')) {
        errorMessage = 'Erro de conexão. Verifique sua internet e tente novamente.'
      } else if (error.message.includes('auth')) {
        errorMessage = 'Erro de autenticação. Faça login novamente.'
      } else if (error.message.includes('timeout')) {
        errorMessage = 'Operação demorou muito. Tente novamente.'
      } else {
        errorMessage = error.message || 'Erro ao processar anamnese'
      }
      
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">1. Informações Pessoais</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Nome Completo *</Label>
                <Input
                  value={formData.nomeCompleto}
                  onChange={(e) => updateFormData('nomeCompleto', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Data de Nascimento *</Label>
                <Input
                  type="date"
                  value={formData.dataNascimento}
                  onChange={(e) => updateFormData('dataNascimento', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Idade *</Label>
                <Input
                  type="number"
                  value={formData.idade}
                  onChange={(e) => updateFormData('idade', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Sexo *</Label>
                <Select onValueChange={(value) => updateFormData('sexo', value)}>
                  <SelectTrigger className="bg-gray-800/50 border-gray-600 text-white">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    <SelectItem value="masculino" className="text-white">Masculino</SelectItem>
                    <SelectItem value="feminino" className="text-white">Feminino</SelectItem>
                    <SelectItem value="outro" className="text-white">Outro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">CPF</Label>
                <Input
                  value={formData.cpf}
                  onChange={(e) => updateFormData('cpf', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="000.000.000-00"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Telefone *</Label>
                <Input
                  value={formData.telefone}
                  onChange={(e) => updateFormData('telefone', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="+55 (11) 99999-9999"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">E-mail *</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Instagram</Label>
                <Input
                  value={formData.instagram}
                  onChange={(e) => updateFormData('instagram', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="@seuusuario"
                />
              </div>
            </div>
            
            <h4 className="text-lg font-medium text-white mt-6 mb-4">Endereço</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Rua/Avenida</Label>
                <Input
                  value={formData.endereco.rua}
                  onChange={(e) => updateNestedData('endereco', 'rua', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Número</Label>
                <Input
                  value={formData.endereco.numero}
                  onChange={(e) => updateNestedData('endereco', 'numero', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Bairro</Label>
                <Input
                  value={formData.endereco.bairro}
                  onChange={(e) => updateNestedData('endereco', 'bairro', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Cidade</Label>
                <Input
                  value={formData.endereco.cidade}
                  onChange={(e) => updateNestedData('endereco', 'cidade', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Estado</Label>
                <Input
                  value={formData.endereco.estado}
                  onChange={(e) => updateNestedData('endereco', 'estado', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">CEP</Label>
                <Input
                  value={formData.endereco.cep}
                  onChange={(e) => updateNestedData('endereco', 'cep', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="00000-000"
                />
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">2. Medidas e Objetivos</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Peso (kg) *</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={formData.peso}
                  onChange={(e) => updateFormData('peso', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Altura (cm) *</Label>
                <Input
                  type="number"
                  value={formData.altura}
                  onChange={(e) => updateFormData('altura', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Cintura (cm)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={formData.cintura}
                  onChange={(e) => updateFormData('cintura', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Na menor circunferência"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Quadril (cm)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={formData.quadril}
                  onChange={(e) => updateFormData('quadril', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Na maior circunferência do glúteo"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label className="text-gray-300">Objetivo (descreva detalhadamente) *</Label>
              <Textarea
                value={formData.objetivo}
                onChange={(e) => updateFormData('objetivo', e.target.value)}
                className="bg-gray-800/50 border-gray-600 text-white min-h-[100px]"
                placeholder="Descreva seu objetivo principal..."
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-gray-300">Onde conheceu meu trabalho?</Label>
              <Input
                value={formData.ondeConheceu}
                onChange={(e) => updateFormData('ondeConheceu', e.target.value)}
                className="bg-gray-800/50 border-gray-600 text-white"
                placeholder="Instagram, indicação, etc."
              />
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">3. Histórico e Dificuldades</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Já foi em algum nutricionista antes?</Label>
                <RadioGroup onValueChange={(value) => updateFormData('jaNutricionista', value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sim" id="nutri-sim" />
                    <Label htmlFor="nutri-sim" className="text-gray-300">Sim</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="nao" id="nutri-nao" />
                    <Label htmlFor="nutri-nao" className="text-gray-300">Não</Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Se sim, o que funcionou para você?</Label>
                <Textarea
                  value={formData.oQueFuncionou}
                  onChange={(e) => updateFormData('oQueFuncionou', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Descreva o que funcionou..."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Qual a sua maior dificuldade relacionada ao seu objetivo? *</Label>
                <Textarea
                  value={formData.maiorDificuldade}
                  onChange={(e) => updateFormData('maiorDificuldade', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Descreva sua maior dificuldade..."
                  required
                />
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">4. Hábitos e Preferências Alimentares</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Possui alguma restrição alimentar? (vegetariano/vegano)</Label>
                <Input
                  value={formData.restricaoAlimentar}
                  onChange={(e) => updateFormData('restricaoAlimentar', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Ex: vegetariano, vegano, etc."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Possui alergia ou intolerância alimentar?</Label>
                <Input
                  value={formData.alergiaIntolerancia}
                  onChange={(e) => updateFormData('alergiaIntolerancia', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Ex: lactose, glúten, etc."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Que alimentos você não gosta ou não te fazem bem?</Label>
                <Textarea
                  value={formData.alimentosNaoGosta}
                  onChange={(e) => updateFormData('alimentosNaoGosta', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Liste os alimentos..."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Descreva quais tipos de carboidratos prefere:</Label>
                <Textarea
                  value={formData.carboidratosPreferidos}
                  onChange={(e) => updateFormData('carboidratosPreferidos', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Ex: arroz, macarrão, pães, batatas, aveia, tapioca, etc."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Descreva quais tipos de proteínas prefere:</Label>
                <Textarea
                  value={formData.proteinasPreferidas}
                  onChange={(e) => updateFormData('proteinasPreferidas', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Ex: peito de frango, filé de peixe, ovos, patinho, etc."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Descreva quais tipos de frutas prefere:</Label>
                <Textarea
                  value={formData.frutasPreferidas}
                  onChange={(e) => updateFormData('frutasPreferidas', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Liste suas frutas preferidas..."
                />
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">5. Estilo de Vida e Rotina</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Fuma?</Label>
                <RadioGroup onValueChange={(value) => updateFormData('fuma', value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sim" id="fuma-sim" />
                    <Label htmlFor="fuma-sim" className="text-gray-300">Sim</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="nao" id="fuma-nao" />
                    <Label htmlFor="fuma-nao" className="text-gray-300">Não</Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Quantos cigarros por dia?</Label>
                <Input
                  value={formData.cigarrosPorDia}
                  onChange={(e) => updateFormData('cigarrosPorDia', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Ingere bebida alcoólica?</Label>
                <Input
                  value={formData.bebidaAlcoolica}
                  onChange={(e) => updateFormData('bebidaAlcoolica', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Frequência/Tipo"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Mora com quantas pessoas?</Label>
                <Input
                  type="number"
                  value={formData.moraComQuantas}
                  onChange={(e) => updateFormData('moraComQuantas', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Horário de trabalho</Label>
                <Input
                  value={formData.horarioTrabalho}
                  onChange={(e) => updateFormData('horarioTrabalho', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Ex: 8h às 17h"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Trabalha em pé ou sentado?</Label>
                <RadioGroup onValueChange={(value) => updateFormData('trabalhaPeOuSentado', value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="pe" id="trabalha-pe" />
                    <Label htmlFor="trabalha-pe" className="text-gray-300">Em pé</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sentado" id="trabalha-sentado" />
                    <Label htmlFor="trabalha-sentado" className="text-gray-300">Sentado</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="misto" id="trabalha-misto" />
                    <Label htmlFor="trabalha-misto" className="text-gray-300">Misto</Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Acorda que horas?</Label>
                <Input
                  type="time"
                  value={formData.acordaHoras}
                  onChange={(e) => updateFormData('acordaHoras', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Dorme que horas?</Label>
                <Input
                  type="time"
                  value={formData.dormeHoras}
                  onChange={(e) => updateFormData('dormeHoras', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Quantas horas dorme por noite?</Label>
                <Input
                  type="number"
                  step="0.5"
                  value={formData.horasSono}
                  onChange={(e) => updateFormData('horasSono', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Quantos litros de água por dia?</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={formData.litrosAgua}
                  onChange={(e) => updateFormData('litrosAgua', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
            </div>
          </div>
        )

      case 6:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">6. Saúde e Histórico Clínico</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Você tem algum problema de saúde? Se sim, qual?</Label>
                <Textarea
                  value={formData.problemaSaude}
                  onChange={(e) => updateFormData('problemaSaude', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Descreva problemas de saúde..."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Você faz ou já fez uso de algum medicamento contínuo?</Label>
                <Textarea
                  value={formData.medicamentoContinuo}
                  onChange={(e) => updateFormData('medicamentoContinuo', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Liste medicamentos e dosagens..."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Como é seu hábito intestinal?</Label>
                <Select onValueChange={(value) => updateFormData('habitoIntestinal', value)}>
                  <SelectTrigger className="bg-gray-800/50 border-gray-600 text-white">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    <SelectItem value="normal" className="text-white">Normal (1x por dia)</SelectItem>
                    <SelectItem value="constipado" className="text-white">Constipado (menos de 3x por semana)</SelectItem>
                    <SelectItem value="diarreia" className="text-white">Diarreia frequente</SelectItem>
                    <SelectItem value="irregular" className="text-white">Irregular</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Como é seu hábito urinário?</Label>
                <Select onValueChange={(value) => updateFormData('habitoUrinario', value)}>
                  <SelectTrigger className="bg-gray-800/50 border-gray-600 text-white">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    <SelectItem value="normal" className="text-white">Normal</SelectItem>
                    <SelectItem value="frequente" className="text-white">Muito frequente</SelectItem>
                    <SelectItem value="pouco" className="text-white">Pouco frequente</SelectItem>
                    <SelectItem value="dor" className="text-white">Com dor/ardência</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Possui algum suplemento em mãos que esteja ou não usando?</Label>
                <Textarea
                  value={formData.suplementos}
                  onChange={(e) => updateFormData('suplementos', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Liste suplementos que possui..."
                />
              </div>
            </div>
          </div>
        )

      case 7:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">7. Saúde da Mulher (se aplicável)</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Como é seu ciclo menstrual?</Label>
                <Select onValueChange={(value) => updateFormData('cicloMenstrual', value)}>
                  <SelectTrigger className="bg-gray-800/50 border-gray-600 text-white">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    <SelectItem value="regular" className="text-white">Regular (28-30 dias)</SelectItem>
                    <SelectItem value="irregular" className="text-white">Irregular</SelectItem>
                    <SelectItem value="ausente" className="text-white">Ausente</SelectItem>
                    <SelectItem value="menopausa" className="text-white">Menopausa</SelectItem>
                    <SelectItem value="nao-se-aplica" className="text-white">Não se aplica</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Última menstruação:</Label>
                <Input
                  type="date"
                  value={formData.ultimaMenstruacao}
                  onChange={(e) => updateFormData('ultimaMenstruacao', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Como você considera sua TPM?</Label>
                <Select onValueChange={(value) => updateFormData('tpm', value)}>
                  <SelectTrigger className="bg-gray-800/50 border-gray-600 text-white">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    <SelectItem value="leve" className="text-white">Leve</SelectItem>
                    <SelectItem value="moderada" className="text-white">Moderada</SelectItem>
                    <SelectItem value="intensa" className="text-white">Intensa</SelectItem>
                    <SelectItem value="nao-tenho" className="text-white">Não tenho</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Faz uso de algum método contraceptivo?</Label>
                <Input
                  value={formData.metodoContraceptivo}
                  onChange={(e) => updateFormData('metodoContraceptivo', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Ex: pílula, DIU, etc."
                />
              </div>
            </div>
          </div>
        )

      case 8:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">8. Uso de Hormônios (se aplicável)</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Você faz ou já fez uso hormonal?</Label>
                <RadioGroup onValueChange={(value) => updateFormData('usoHormonal', value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sim-atual" id="hormonio-sim-atual" />
                    <Label htmlFor="hormonio-sim-atual" className="text-gray-300">Sim, atualmente</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sim-passado" id="hormonio-sim-passado" />
                    <Label htmlFor="hormonio-sim-passado" className="text-gray-300">Sim, no passado</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="nao" id="hormonio-nao" />
                    <Label htmlFor="hormonio-nao" className="text-gray-300">Não</Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Se sim, qual dosagem e por quanto tempo fez uso?</Label>
                <Textarea
                  value={formData.dosagemTempo}
                  onChange={(e) => updateFormData('dosagemTempo', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Descreva dosagem e tempo de uso..."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Se já fez uso de hormônios, qual seu protocolo atual?</Label>
                <Textarea
                  value={formData.protocoloAtual}
                  onChange={(e) => updateFormData('protocoloAtual', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Dosagem e há quanto tempo está usando..."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Tem interesse em fazer uso hormonal?</Label>
                <Textarea
                  value={formData.interesseHormonal}
                  onChange={(e) => updateFormData('interesseHormonal', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Se sim, sabe dos riscos e tem algum protocolo em mente?"
                />
              </div>
            </div>
          </div>
        )

      case 9:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">9. Rotina Alimentar Atual</h3>
            
            <div className="space-y-6">
              {formData.refeicoes.map((refeicao, index) => (
                <div key={index} className="border border-gray-700 rounded-lg p-4">
                  <h4 className="text-lg font-medium text-white mb-3">Refeição {refeicao.numero}</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-gray-300">O que come:</Label>
                      <Textarea
                        value={refeicao.oQuecome}
                        onChange={(e) => updateRefeicao(index, 'oQuecome', e.target.value)}
                        className="bg-gray-800/50 border-gray-600 text-white"
                        placeholder="Descreva o que costuma comer..."
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-gray-300">O que gostaria de comer:</Label>
                      <Textarea
                        value={refeicao.oQueGostaria}
                        onChange={(e) => updateRefeicao(index, 'oQueGostaria', e.target.value)}
                        className="bg-gray-800/50 border-gray-600 text-white"
                        placeholder="O que gostaria de comer..."
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-gray-300">Horário:</Label>
                      <Input
                        type="time"
                        value={refeicao.horario}
                        onChange={(e) => updateRefeicao(index, 'horario', e.target.value)}
                        className="bg-gray-800/50 border-gray-600 text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 10:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">10. Rotina de Treinos</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Quais atividades físicas você pratica atualmente?</Label>
                <Textarea
                  value={formData.atividadesFisicas}
                  onChange={(e) => updateFormData('atividadesFisicas', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Musculação, corrida, natação, etc."
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Treina que horas?</Label>
                  <Input
                    value={formData.horarioTreino}
                    onChange={(e) => updateFormData('horarioTreino', e.target.value)}
                    className="bg-gray-800/50 border-gray-600 text-white"
                    placeholder="Ex: 7h às 8h"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="text-gray-300">Treina há quanto tempo?</Label>
                  <Input
                    value={formData.treinaHaQuantoTempo}
                    onChange={(e) => updateFormData('treinaHaQuantoTempo', e.target.value)}
                    className="bg-gray-800/50 border-gray-600 text-white"
                    placeholder="Ex: 2 anos"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="text-gray-300">Treina quantas horas por dia?</Label>
                  <Input
                    type="number"
                    step="0.5"
                    value={formData.horasPorDia}
                    onChange={(e) => updateFormData('horasPorDia', e.target.value)}
                    className="bg-gray-800/50 border-gray-600 text-white"
                    placeholder="Ex: 1.5"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="text-gray-300">Musculação quantas vezes na semana?</Label>
                  <Input
                    type="number"
                    value={formData.musculacaoVezesSemana}
                    onChange={(e) => updateFormData('musculacaoVezesSemana', e.target.value)}
                    className="bg-gray-800/50 border-gray-600 text-white"
                    placeholder="Ex: 5"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Já treinou em jejum? Se sim, como foi?</Label>
                <Textarea
                  value={formData.treinoJejum}
                  onChange={(e) => updateFormData('treinoJejum', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Descreva sua experiência..."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Qual a sua divisão de treino atual?</Label>
                <Textarea
                  value={formData.divisaoTreino}
                  onChange={(e) => updateFormData('divisaoTreino', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Ex: Peito/Tríceps, Costas/Bíceps, etc."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Já teve alguma lesão? Se sim, explique detalhadamente:</Label>
                <Textarea
                  value={formData.lesoes}
                  onChange={(e) => updateFormData('lesoes', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                  placeholder="Descreva lesões e se ainda há sequelas..."
                />
              </div>
            </div>
          </div>
        )

      case 11:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">11. Observações Finais</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Há alguma observação que gostaria de informar para a prescrição da sua nova rotina alimentar?</Label>
                <Textarea
                  value={formData.observacaoAlimentar}
                  onChange={(e) => updateFormData('observacaoAlimentar', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white min-h-[120px]"
                  placeholder="Observações sobre alimentação..."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Há alguma observação que gostaria de informar para a prescrição da sua nova rotina de treinos?</Label>
                <Textarea
                  value={formData.observacaoTreino}
                  onChange={(e) => updateFormData('observacaoTreino', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white min-h-[120px]"
                  placeholder="Observações sobre treinos..."
                />
              </div>
            </div>
          </div>
        )

      case 12:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">12. Indicação</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Teria 2 ou 3 amigos/familiares para indicar que gostariam de ter um acompanhamento como o nosso?</Label>
                <Textarea
                  value={formData.indicacoes}
                  onChange={(e) => updateFormData('indicacoes', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white min-h-[120px]"
                  placeholder="Nome e telefone dos contatos..."
                />
              </div>
            </div>
          </div>
        )

      case 13:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">13. Finalização</h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-gray-300">Data do preenchimento:</Label>
                <Input
                  type="date"
                  value={formData.dataPreenchimento}
                  onChange={(e) => updateFormData('dataPreenchimento', e.target.value)}
                  className="bg-gray-800/50 border-gray-600 text-white"
                />
              </div>
              
              <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-500/30 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-white mb-4">Termo de Adesão ao Acompanhamento</h4>
                <p className="text-gray-300 mb-4">
                  Antes de seguir, é importante que você conheça os termos do nosso acompanhamento. 
                  Este é o contrato que formaliza sua adesão ao plano escolhido e explica de forma 
                  transparente como funciona o serviço, prazos, deveres e garantias — pra que tudo 
                  fique claro desde o início.
                </p>
                <p className="text-gray-300 mb-4">
                  👉🏼 A leitura é rápida e vai te ajudar a entender exatamente o que esperar do nosso trabalho juntos.
                </p>
                <p className="text-purple-400 font-semibold">
                  OBRIGADO PELA CONFIANÇA E BEM VINDO(A) AO TIME!!! TENHO CERTEZA QUE VOCÊ TERÁ ÓTIMOS RESULTADOS! 🎯
                </p>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms" className="text-gray-300">
                  Li e concordo com os termos do acompanhamento
                </Label>
              </div>
            </div>
          </div>
        )

      default:
        return (
          <div className="text-center py-8">
            <h3 className="text-xl font-semibold text-white mb-4">Etapa {currentStep}</h3>
            <p className="text-gray-400">Esta seção está sendo desenvolvida...</p>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <FileText className="w-6 h-6 mr-2 text-purple-400" />
            <span className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Formulário de Anamnese
            </span>
          </div>
          
          <h1 className="text-3xl font-bold mb-2">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Vamos conhecer você melhor
            </span>
          </h1>
          
          <p className="text-gray-400 mb-6">
            Preencha este formulário para criarmos seu plano personalizado
          </p>
          
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Etapa {currentStep} de {totalSteps}</span>
              <span>{Math.round(progress)}% concluído</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 mb-6">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="border-gray-600 text-gray-300 hover:bg-gray-800"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Anterior
          </Button>
          
          {currentStep === totalSteps ? (
            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              {loading ? 'Enviando...' : (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Finalizar
                </>
              )}
            </Button>
          ) : (
            <Button
              onClick={nextStep}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              Próximo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}