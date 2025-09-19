import { CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Utensils, Dumbbell, MessageCircle, TrendingUp, LogOut, Zap, Target, Activity, Loader2 } from 'lucide-react'
import { useDashboardStats } from '@/hooks/useDashboardStats'

export default function DashboardFallback() {
  const { stats, loading: statsLoading, error: statsError } = useDashboardStats();
  
  const handleSignOut = () => {
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <Zap className="w-5 h-5 mr-2 text-purple-400" />
                <span className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Fitness AI Dashboard
                </span>
              </div>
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              ✨ Bem-vindo ao seu Dashboard ✨
            </span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Acompanhe sua jornada fitness com inteligência artificial personalizada
          </p>
        </div>

        {/* Stats Cards */}
        {statsError && (
          <div className="mb-4 p-4 bg-red-900/20 border border-red-500/30 rounded-lg text-red-400 text-center">
            Erro ao carregar estatísticas: {statsError}
          </div>
        )}
        {!statsLoading && !statsError && stats.activeDays === 0 && !stats.currentWeight && (
          <div className="mb-6 p-6 bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-purple-500/30 rounded-lg text-center">
            <div className="mb-4">
              <Zap className="w-12 h-12 text-purple-400 mx-auto mb-2" />
              <h3 className="text-xl font-semibold text-white mb-2">Complete seu perfil</h3>
              <p className="text-gray-300 mb-4">
                Para ver suas estatísticas personalizadas, complete seu perfil com seus dados básicos.
              </p>
              <Button 
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                onClick={() => window.location.href = '/anamnese'}
              >
                <Target className="w-4 h-4 mr-2" />
                Completar Perfil
              </Button>
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 border border-blue-700/30 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-400 text-sm font-medium">Dias Ativos</p>
                {statsLoading ? (
                  <div className="flex items-center">
                    <Loader2 className="w-4 h-4 animate-spin text-white mr-2" />
                    <p className="text-2xl font-bold text-white">--</p>
                  </div>
                ) : (
                  <p className="text-2xl font-bold text-white">{stats.activeDays}</p>
                )}
              </div>
              <Activity className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 border border-purple-700/30 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-400 text-sm font-medium">Metas Concluídas</p>
                {statsLoading ? (
                  <div className="flex items-center">
                    <Loader2 className="w-4 h-4 animate-spin text-white mr-2" />
                    <p className="text-2xl font-bold text-white">--</p>
                  </div>
                ) : (
                  <p className="text-2xl font-bold text-white">{stats.completedGoals}</p>
                )}
              </div>
              <Target className="w-8 h-8 text-purple-400" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-900/20 to-green-800/20 border border-green-700/30 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-400 text-sm font-medium">Progresso</p>
                {statsLoading ? (
                  <div className="flex items-center">
                    <Loader2 className="w-4 h-4 animate-spin text-white mr-2" />
                    <p className="text-2xl font-bold text-white">--%</p>
                  </div>
                ) : (
                  <p className="text-2xl font-bold text-white">{stats.progressPercentage}%</p>
                )}
              </div>
              <TrendingUp className="w-8 h-8 text-green-400" />
            </div>
          </div>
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
            <div className="bg-gray-900/50 border border-gray-700 rounded-lg">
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
                  <Button 
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    onClick={() => window.location.href = '/anamnese'}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Configurar Agora
                  </Button>
                </div>
              </CardContent>
            </div>
          </TabsContent>

          <TabsContent value="workout">
            <div className="bg-gray-900/50 border border-gray-700 rounded-lg">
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
                  <Button 
                    className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                    onClick={() => window.location.href = '/anamnese'}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Configurar Agora
                  </Button>
                </div>
              </CardContent>
            </div>
          </TabsContent>

          <TabsContent value="chat">
            <div className="bg-gray-900/50 border border-gray-700 rounded-lg">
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
                  <Button 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    onClick={() => window.location.href = '/anamnese'}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Configurar Agora
                  </Button>
                </div>
              </CardContent>
            </div>
          </TabsContent>

          <TabsContent value="progress">
            <div className="bg-gray-900/50 border border-gray-700 rounded-lg">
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
                  {!statsLoading && stats.currentWeight && (
                    <div className="mb-6 space-y-2">
                      <div className="flex justify-between items-center bg-gray-800/50 rounded-lg p-3">
                        <span className="text-gray-300">Peso Atual:</span>
                        <span className="text-white font-semibold">{stats.currentWeight} kg</span>
                      </div>
                      {stats.targetWeight && (
                        <div className="flex justify-between items-center bg-gray-800/50 rounded-lg p-3">
                          <span className="text-gray-300">Meta:</span>
                          <span className="text-white font-semibold">{stats.targetWeight} kg</span>
                        </div>
                      )}
                      {stats.weightLoss > 0 && (
                        <div className="flex justify-between items-center bg-green-800/20 rounded-lg p-3">
                          <span className="text-green-300">Perda de Peso:</span>
                          <span className="text-green-400 font-semibold">-{stats.weightLoss} kg</span>
                        </div>
                      )}
                    </div>
                  )}
                  <p className="text-gray-300 mb-4">
                    {stats.currentWeight ? 'Continue registrando seu peso para acompanhar sua evolução.' : 'Registre seu peso e medidas para acompanhar sua evolução.'}
                  </p>
                  <p className="text-sm text-gray-500 mb-6">
                    {stats.currentWeight ? 'Adicione novas medições para ver seu progresso.' : 'Configure o Supabase para começar a registrar seus dados.'}
                  </p>
                  <Button 
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                    onClick={() => window.location.href = '/anamnese'}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Configurar Agora
                  </Button>
                </div>
              </CardContent>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}