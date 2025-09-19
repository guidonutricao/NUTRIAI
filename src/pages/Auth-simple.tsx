import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { MagicCard } from '@/components/ui/magic-card'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { GridPattern } from '@/components/ui/grid-pattern'
import Particles from '@/components/ui/particles'
import AnimatedGradientText from '@/components/ui/animated-gradient-text'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { Dumbbell, Sparkles } from 'lucide-react'

const activityLevels = [
  { value: 'sedentary', label: 'Sedentário (pouco ou nenhum exercício)' },
  { value: 'lightly_active', label: 'Levemente ativo (exercício leve 1-3 dias/semana)' },
  { value: 'moderately_active', label: 'Moderadamente ativo (exercício moderado 3-5 dias/semana)' },
  { value: 'very_active', label: 'Muito ativo (exercício pesado 6-7 dias/semana)' },
  { value: 'extremely_active', label: 'Extremamente ativo (exercício muito pesado, trabalho físico)' },
]

const goals = [
  { value: 'weight_loss', label: 'Emagrecimento' },
  { value: 'muscle_gain', label: 'Ganho de massa muscular' },
  { value: 'body_recomposition', label: 'Recomposição corporal' },
]

export default function AuthSimple() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  
  // Form states
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [activityLevel, setActivityLevel] = useState('')
  const [goal, setGoal] = useState('')

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (password !== confirmPassword) {
      toast.error('Senhas não coincidem')
      return
    }

    if (!weight || !height || !activityLevel || !goal) {
      toast.error('Preencha todos os campos')
      return
    }

    setLoading(true)
    
    try {
      // Test Supabase connection first
      console.log('Testing Supabase connection...')
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {
        console.error('Supabase auth error:', error)
        toast.error(`Erro de autenticação: ${error.message}`)
        return
      }

      console.log('User created:', data.user?.id)
      toast.success('Conta criada com sucesso!')
      
      // Redirect to dashboard or show success message
      window.location.href = '/dashboard'
      
    } catch (error: any) {
      console.error('Signup error:', error)
      toast.error(`Erro: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        toast.error(`Erro: ${error.message}`)
        return
      }

      toast.success('Login realizado com sucesso!')
      window.location.href = '/dashboard'
      
    } catch (error: any) {
      toast.error(`Erro: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex items-center justify-center">
      {/* Background Effects */}
      <GridPattern 
        className="absolute inset-0 opacity-20" 
        width={60} 
        height={60}
        maxOpacity={0.1}
      />
      <Particles
        className="absolute inset-0"
        quantity={100}
        ease={80}
        color="#ffffff"
        refresh
      />
      
      <div className="relative z-10 w-full max-w-md p-4">
        {/* Header */}
        <div className="text-center mb-8">
          <AnimatedGradientText className="mb-4">
            <Dumbbell className="w-4 h-4 mr-2" />
            Fitness AI Platform
          </AnimatedGradientText>
          
          <h1 className="text-3xl font-bold mb-2">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {isSignUp ? 'Criar Conta' : 'Bem-vindo de volta'}
            </span>
          </h1>
          
          <p className="text-gray-400">
            {isSignUp 
              ? 'Preencha seus dados para começar sua jornada fitness'
              : 'Entre com suas credenciais para acessar sua conta'
            }
          </p>
        </div>

        <MagicCard className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-xl font-bold text-white flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              {isSignUp ? 'Criar Conta' : 'Entrar'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={isSignUp ? handleSignUp : handleSignIn} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-300">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500"
                  placeholder="seu@email.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-300">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500"
                  placeholder="••••••••"
                />
              </div>

            {isSignUp && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-gray-300">Confirmar Senha</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500"
                    placeholder="••••••••"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="weight" className="text-gray-300">Peso (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      step="0.1"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      required
                      className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500"
                      placeholder="70.5"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="height" className="text-gray-300">Altura (cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      required
                      className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500"
                      placeholder="175"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-300">Nível de Atividade Física</Label>
                  <Select onValueChange={setActivityLevel} required>
                    <SelectTrigger className="bg-gray-800/50 border-gray-600 text-white">
                      <SelectValue placeholder="Selecione seu nível de atividade" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      {activityLevels.map((level) => (
                        <SelectItem key={level.value} value={level.value} className="text-white hover:bg-gray-700">
                          {level.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-300">Objetivo</Label>
                  <RadioGroup onValueChange={setGoal} className="grid grid-cols-1 gap-2">
                    {goals.map((goalOption) => (
                      <div key={goalOption.value} className="flex items-center space-x-2">
                        <RadioGroupItem value={goalOption.value} id={goalOption.value} className="border-gray-600 text-purple-500" />
                        <Label htmlFor={goalOption.value} className="text-sm text-gray-300">
                          {goalOption.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </>
            )}

              <ShimmerButton 
                type="submit" 
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600" 
                disabled={loading}
              >
                {loading 
                  ? (isSignUp ? 'Criando conta...' : 'Entrando...') 
                  : (isSignUp ? 'Criar Conta' : 'Entrar')
                }
              </ShimmerButton>
            </form>

            <div className="mt-4 text-center">
              <Button
                variant="link"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-sm text-gray-400 hover:text-white"
              >
                {isSignUp 
                  ? 'Já tem uma conta? Faça login'
                  : 'Não tem uma conta? Cadastre-se'
                }
              </Button>
            </div>
          </CardContent>
        </MagicCard>
      </div>
    </div>
  )
}