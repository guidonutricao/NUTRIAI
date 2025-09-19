import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useAuth } from '@/contexts/AuthContext'
import { ActivityLevel, Goal } from '@/lib/supabase'
import { toast } from 'sonner'

const signUpSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
  confirmPassword: z.string(),
  weight: z.number().min(30, 'Peso deve ser maior que 30kg').max(300, 'Peso deve ser menor que 300kg'),
  height: z.number().min(100, 'Altura deve ser maior que 100cm').max(250, 'Altura deve ser menor que 250cm'),
  activity_level: z.enum(['sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extremely_active']),
  goal: z.enum(['weight_loss', 'muscle_gain', 'body_recomposition']),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Senhas não coincidem",
  path: ["confirmPassword"],
})

const signInSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
})

type SignUpFormData = z.infer<typeof signUpSchema>
type SignInFormData = z.infer<typeof signInSchema>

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

export default function Auth() {
  const [isSignUp, setIsSignUp] = useState(false)
  const { signUp, signIn } = useAuth()

  const signUpForm = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  })

  const signInForm = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  })

  const onSignUp = async (data: SignUpFormData) => {
    try {
      await signUp(data.email, data.password, {
        weight: data.weight,
        height: data.height,
        activity_level: data.activity_level as ActivityLevel,
        goal: data.goal as Goal,
      })
      toast.success('Conta criada com sucesso!')
    } catch (error: any) {
      toast.error(error.message || 'Erro ao criar conta')
    }
  }

  const onSignIn = async (data: SignInFormData) => {
    try {
      await signIn(data.email, data.password)
      toast.success('Login realizado com sucesso!')
    } catch (error: any) {
      toast.error(error.message || 'Erro ao fazer login')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            {isSignUp ? 'Criar Conta' : 'Entrar'}
          </CardTitle>
          <CardDescription>
            {isSignUp 
              ? 'Preencha seus dados para começar sua jornada fitness'
              : 'Entre com suas credenciais para acessar sua conta'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isSignUp ? (
            <form onSubmit={signUpForm.handleSubmit(onSignUp)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  {...signUpForm.register('email')}
                />
                {signUpForm.formState.errors.email && (
                  <p className="text-sm text-red-500">{signUpForm.formState.errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  {...signUpForm.register('password')}
                />
                {signUpForm.formState.errors.password && (
                  <p className="text-sm text-red-500">{signUpForm.formState.errors.password.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmar Senha</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  {...signUpForm.register('confirmPassword')}
                />
                {signUpForm.formState.errors.confirmPassword && (
                  <p className="text-sm text-red-500">{signUpForm.formState.errors.confirmPassword.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weight">Peso (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    {...signUpForm.register('weight', { valueAsNumber: true })}
                  />
                  {signUpForm.formState.errors.weight && (
                    <p className="text-sm text-red-500">{signUpForm.formState.errors.weight.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="height">Altura (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    {...signUpForm.register('height', { valueAsNumber: true })}
                  />
                  {signUpForm.formState.errors.height && (
                    <p className="text-sm text-red-500">{signUpForm.formState.errors.height.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Nível de Atividade Física</Label>
                <Select onValueChange={(value) => signUpForm.setValue('activity_level', value as ActivityLevel)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione seu nível de atividade" />
                  </SelectTrigger>
                  <SelectContent>
                    {activityLevels.map((level) => (
                      <SelectItem key={level.value} value={level.value}>
                        {level.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {signUpForm.formState.errors.activity_level && (
                  <p className="text-sm text-red-500">{signUpForm.formState.errors.activity_level.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Objetivo</Label>
                <RadioGroup
                  onValueChange={(value) => signUpForm.setValue('goal', value as Goal)}
                  className="grid grid-cols-1 gap-2"
                >
                  {goals.map((goal) => (
                    <div key={goal.value} className="flex items-center space-x-2">
                      <RadioGroupItem value={goal.value} id={goal.value} />
                      <Label htmlFor={goal.value} className="text-sm">
                        {goal.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                {signUpForm.formState.errors.goal && (
                  <p className="text-sm text-red-500">{signUpForm.formState.errors.goal.message}</p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={signUpForm.formState.isSubmitting}>
                {signUpForm.formState.isSubmitting ? 'Criando conta...' : 'Criar Conta'}
              </Button>
            </form>
          ) : (
            <form onSubmit={signInForm.handleSubmit(onSignIn)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  {...signInForm.register('email')}
                />
                {signInForm.formState.errors.email && (
                  <p className="text-sm text-red-500">{signInForm.formState.errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  {...signInForm.register('password')}
                />
                {signInForm.formState.errors.password && (
                  <p className="text-sm text-red-500">{signInForm.formState.errors.password.message}</p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={signInForm.formState.isSubmitting}>
                {signInForm.formState.isSubmitting ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>
          )}

          <div className="mt-4 text-center">
            <Button
              variant="link"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm"
            >
              {isSignUp 
                ? 'Já tem uma conta? Faça login'
                : 'Não tem uma conta? Cadastre-se'
              }
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}