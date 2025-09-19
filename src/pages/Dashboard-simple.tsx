import { CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MagicCard } from '@/components/ui/magic-card'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { GridPattern } from '@/components/ui/grid-pattern'
import NumberTicker from '@/components/ui/number-ticker'
import SparklesText from '@/components/ui/sparkles-text'
import AnimatedGradientText from '@/components/ui/animated-gradient-text'
import { Utensils, Dumbbell, MessageCircle, TrendingUp, LogOut, Zap, Target, Activity } from 'lucide-react'

export default function DashboardSimple() {
  const handleSignOut = () => {
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Effects */}
      <GridPattern 
        className="absolute inset-0 opacity-10" 
        width={60} 
        height={60}
        maxOpacity={0.05}
      />
      
      {/* Header */}
      <header className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-700 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <AnimatedGradientText>
                <Zap className="w-4 h-4 mr-2" />
                Fitness AI Dashboard
              </AnimatedGradientText>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={handleSignOut} className="border-gray-600 text-gray-300 hover:bg-gray-800">
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Welcome Section */}
        <div className="text-center mb-8">
          <SparklesText 
            text="Bem-vindo ao seu Dashboard" 
            className="text-3xl font-bold mb-4"
          />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Acompanhe sua jornada fitness com inteligência artificial personalizada
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <MagicCard className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 border-blue-700/30">
            <div className="flex items-center justify-between p-6">
              <div>
                <p className="text-blue-400 text-sm font-medium">Dias Ativos</p>
                <NumberTicker value={15} className="text-2xl font-bold text-white" />
              </div>
              <Activity className="w-8 h-8 text-blue-400" />
            </div>
          </MagicCard>
          
          <MagicCard className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 border-purple-700/30">
            <div className="flex items-center justify-between p-6">
              <div>
                <p className="text-purple-400 text-sm font-medium">Metas Concluídas</p>
                <NumberTicker value={8} className="text-2xl font-bold text-white" />
              </div>
              <Target className="w-8 h-8 text-purple-400" />
            </div>
          </MagicCard>
          
          <MagicCard className="bg-gradient-to-br from-green-900/20 to-green-800/20 border-green-700/30">
            <div className="flex items-center justify-between p-6">
              <div>
                <p className="text-green-400 text-sm font-medium">Progresso</p>
                <div className="flex items-center">
                  <NumberTicker value={87} className="text-2xl font-bold text-white" />
                  <span className="text-2xl font-bold text-white">%</span>
                </div>
              </div>
              <TrendingUp className="w-8 h-8 text-green-400" />
            </div>
          </MagicCard>
        </div>

        <Tabs defaultValue="diet" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 bg-gray-900/50 border-gray-700">
            <TabsTrigger value="diet" className="flex items-center space-x-2 data-[state=active]:bg-purple-600">
              <Utensils className="h-4 w-4" />
              <span>Dieta</span>
            </TabsTrigger>
            <TabsTrigger value="workout" className="flex items-center space-x-2 data-[state=active]:bg-purple-600">
              <Dumbbell className="h-4 w-4" />
              <span>Treino</span>
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center space-x-2 data-[state=active]:bg-purple-600">
              <MessageCircle className="h-4 w-4" />
              <span>Chat</span>
            </TabsTrigger>
            <TabsTrigger value="progress" className="flex items-center space-x-2 data-[state=active]:bg-purple-600">
              <TrendingUp className="h-4 w-4" />
              <span>Evolução</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="diet">
            <MagicCard className="bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-white">
                  <Utensils className="h-5 w-5 text-green-400" />
                  <span>Sua Dieta</span>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Plano alimentar personalizado criado pela IA
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Utensils className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <p className="text-gray-300 mb-4">
                    Sua dieta personalizada está sendo preparada pela nossa IA.
                  </p>
                  <p className="text-sm text-gray-500 mb-6">
                    Configure o Supabase e execute as migrações para ver seus dados.
                  </p>
                  <ShimmerButton className="bg-gradient-to-r from-green-600 to-emerald-600">
                    <Zap className="w-4 h-4 mr-2" />
                    Configurar Agora
                  </ShimmerButton>
                </div>
              </CardContent>
            </MagicCard>
          </TabsContent>

          <TabsContent value="workout">
            <MagicCard className="bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-white">
                  <Dumbbell className="h-5 w-5 text-orange-400" />
                  <span>Seu Treino</span>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Plano de exercícios personalizado criado pela IA
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Dumbbell className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <p className="text-gray-300 mb-4">
                    Seu treino personalizado está sendo preparado pela nossa IA.
                  </p>
                  <p className="text-sm text-gray-500 mb-6">
                    Configure o Supabase e execute as migrações para ver seus dados.
                  </p>
                  <ShimmerButton className="bg-gradient-to-r from-orange-600 to-red-600">
                    <Zap className="w-4 h-4 mr-2" />
                    Configurar Agora
                  </ShimmerButton>
                </div>
              </CardContent>
            </MagicCard>
          </TabsContent>

          <TabsContent value="chat">
            <MagicCard className="bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-white">
                  <MessageCircle className="h-5 w-5 text-blue-400" />
                  <span>Chat com IA</span>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Converse com nossa IA para ajustar sua dieta e treino
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <p className="text-gray-300 mb-4">
                    Chat com IA estará disponível após configurar o Supabase.
                  </p>
                  <p className="text-sm text-gray-500 mb-6">
                    Aqui você poderá conversar com a IA para fazer ajustes em sua dieta e treino.
                  </p>
                  <ShimmerButton className="bg-gradient-to-r from-blue-600 to-purple-600">
                    <Zap className="w-4 h-4 mr-2" />
                    Configurar Agora
                  </ShimmerButton>
                </div>
              </CardContent>
            </MagicCard>
          </TabsContent>

          <TabsContent value="progress">
            <MagicCard className="bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-white">
                  <TrendingUp className="h-5 w-5 text-emerald-400" />
                  <span>Sua Evolução</span>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Acompanhe seu progresso com peso e medidas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <TrendingUp className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <p className="text-gray-300 mb-4">
                    Registre seu peso e medidas para acompanhar sua evolução.
                  </p>
                  <p className="text-sm text-gray-500 mb-6">
                    Configure o Supabase para começar a registrar seus dados.
                  </p>
                  <ShimmerButton className="bg-gradient-to-r from-emerald-600 to-teal-600">
                    <Zap className="w-4 h-4 mr-2" />
                    Configurar Agora
                  </ShimmerButton>
                </div>
              </CardContent>
            </MagicCard>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}