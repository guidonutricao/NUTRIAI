import { MagicCard } from "@/components/ui/magic-card";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import AnimatedGradientText from "@/components/ui/animated-gradient-text";
import { GridPattern } from "@/components/ui/grid-pattern";
import { Meteors } from "@/components/ui/meteors";
import Particles from "@/components/ui/particles";
import NumberTicker from "@/components/ui/number-ticker";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/navigation/Navbar";
import { useStats } from "@/hooks/useStats";
import { 
  Users, 
  Target, 
  TrendingUp, 
  Activity,
  Dumbbell,
  Brain,
  MessageCircle,
  Camera,
  Zap,
  Loader2,
  Check,
  Crown,
  Shield
} from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Iniciante",
    price: "R$ 97",
    period: "/mês",
    description: "Ideal para quem está começando",
    icon: Target,
    popular: false,
    features: [
      "Até 10 alunos",
      "Planos básicos de dieta",
      "Treinos personalizados",
      "Suporte via WhatsApp",
      "Dashboard básico",
      "Relatórios mensais",
    ],
    buttonText: "Começar Agora",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Profissional",
    price: "R$ 197",
    period: "/mês",
    description: "Para nutricionistas e personal trainers",
    icon: Zap,
    popular: true,
    features: [
      "Até 50 alunos",
      "IA para comunicação automática",
      "Análise de progresso com fotos",
      "Planos avançados de nutrição",
      "Treinos com progressão automática",
      "Suporte prioritário 24/7",
      "Relatórios detalhados",
      "Integração com Google Forms",
    ],
    buttonText: "Upgrade Agora",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    name: "Clínica",
    price: "R$ 397",
    period: "/mês",
    description: "Para clínicas e academias",
    icon: Crown,
    popular: false,
    features: [
      "Alunos ilimitados",
      "Múltiplos profissionais",
      "IA avançada personalizada",
      "Análise corporal com IA",
      "White label completo",
      "API para integrações",
      "Gerente de conta dedicado",
      "Treinamento da equipe",
    ],
    buttonText: "Falar com Vendas",
    gradient: "from-amber-500 to-orange-500",
  },
];

const Index = () => {
  const { stats, loading: statsLoading, error: statsError } = useStats();

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <Navbar />
      
      {/* Background Effects */}
      <GridPattern 
        className="absolute inset-0 opacity-20" 
        width={60} 
        height={60}
        maxOpacity={0.1}
      />
      <Particles className="absolute inset-0 opacity-30" quantity={50} />
      <Meteors number={15} />
      
      <div className="relative z-10">
        {/* Hero Section */}
        <div className="container mx-auto px-4 py-20 pt-32">
          <div className="text-center mb-16">
            <AnimatedGradientText className="mb-6">
              <Dumbbell className="w-4 h-4 mr-2" />
              Nutrição e Treino com IA
            </AnimatedGradientText>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent">
                Transforme vidas com
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                inteligência artificial
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Automatize o acompanhamento de seus alunos com IA avançada, planos personalizados 
              de dieta e treino, e comunicação inteligente via WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth">
                <ShimmerButton className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 text-lg">
                  <Users className="w-5 h-5 mr-2" />
                  Começar Agora
                </ShimmerButton>
              </Link>
            </div>
          </div>

          {/* Stats Cards */}
          {statsError && (
            <div className="mb-4 p-4 bg-red-900/20 border border-red-500/30 rounded-lg text-red-400 text-center">
              Erro ao carregar estatísticas: {statsError}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            <MagicCard className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 border-blue-700/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-400 text-sm font-medium">Total de Alunos</p>
                  {statsLoading ? (
                    <div className="flex items-center">
                      <Loader2 className="w-4 h-4 animate-spin text-white mr-2" />
                      <p className="text-2xl font-bold text-white">--</p>
                    </div>
                  ) : (
                    <p className="text-2xl font-bold text-white">{stats.totalStudents}</p>
                  )}
                </div>
                <Users className="w-8 h-8 text-blue-400" />
              </div>
            </MagicCard>
            
            <MagicCard className="bg-gradient-to-br from-green-900/20 to-green-800/20 border-green-700/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-400 text-sm font-medium">Alunos Ativos</p>
                  {statsLoading ? (
                    <div className="flex items-center">
                      <Loader2 className="w-4 h-4 animate-spin text-white mr-2" />
                      <p className="text-2xl font-bold text-white">--</p>
                    </div>
                  ) : (
                    <p className="text-2xl font-bold text-white">{stats.activeStudents}</p>
                  )}
                </div>
                <Activity className="w-8 h-8 text-green-400" />
              </div>
            </MagicCard>
            
            <MagicCard className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 border-purple-700/30">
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
            </MagicCard>
            
            <MagicCard className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 border-orange-700/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-400 text-sm font-medium">Taxa de Sucesso</p>
                  {statsLoading ? (
                    <div className="flex items-center">
                      <Loader2 className="w-4 h-4 animate-spin text-white mr-2" />
                      <p className="text-2xl font-bold text-white">--%</p>
                    </div>
                  ) : (
                    <p className="text-2xl font-bold text-white">{stats.successRate}%</p>
                  )}
                </div>
                <TrendingUp className="w-8 h-8 text-orange-400" />
              </div>
            </MagicCard>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <MagicCard className="p-8 bg-gray-900/50 border-gray-700 text-center">
              <Brain className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4 text-white">IA Personalizada</h3>
              <p className="text-gray-300">
                Inteligência artificial que aprende com cada aluno e personaliza 
                a comunicação e os planos automaticamente.
              </p>
            </MagicCard>
            
            <MagicCard className="p-8 bg-gray-900/50 border-gray-700 text-center">
              <MessageCircle className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4 text-white">WhatsApp Automático</h3>
              <p className="text-gray-300">
                Comunicação automática via WhatsApp com mensagens motivacionais, 
                lembretes e ajustes personalizados.
              </p>
            </MagicCard>
            
            <MagicCard className="p-8 bg-gray-900/50 border-gray-700 text-center">
              <Camera className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4 text-white">Análise Visual</h3>
              <p className="text-gray-300">
                Análise de progresso através de fotos com IA para identificar 
                mudanças corporais e ajustar planos.
              </p>
            </MagicCard>
          </div>



          {/* Plans Section */}
          <div className="mt-32">
            <div className="text-center mb-16">
              <AnimatedGradientText className="mb-6">
                <Target className="w-4 h-4 mr-2" />
                Nossos Planos
              </AnimatedGradientText>
              
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent">
                  Escolha o plano
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  ideal para você
                </span>
              </h2>
              
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Automatize o acompanhamento de seus alunos com IA avançada, 
                planos personalizados e comunicação via WhatsApp.
              </p>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-4xl mx-auto">
              <MagicCard className="text-center p-8 bg-gradient-to-br from-blue-900/20 to-blue-800/20 border-blue-700/30">
                <Users className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <div className="text-4xl font-bold text-white mb-2">
                  <NumberTicker value={2500} />+
                </div>
                <p className="text-blue-300">Alunos Transformados</p>
              </MagicCard>
              
              <MagicCard className="text-center p-8 bg-gradient-to-br from-purple-900/20 to-purple-800/20 border-purple-700/30">
                <TrendingUp className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <div className="text-4xl font-bold text-white mb-2">
                  <NumberTicker value={87} />%
                </div>
                <p className="text-purple-300">Taxa de Sucesso</p>
              </MagicCard>
              
              <MagicCard className="text-center p-8 bg-gradient-to-br from-green-900/20 to-green-800/20 border-green-700/30">
                <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <div className="text-4xl font-bold text-white mb-2">
                  <NumberTicker value={24} />/7
                </div>
                <p className="text-green-300">IA Disponível</p>
              </MagicCard>
            </div>

            {/* Plans Grid */}
            <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-24">
              {plans.map((plan) => {
                const IconComponent = plan.icon;
                return (
                  <MagicCard
                    key={plan.name}
                    className={`relative p-8 overflow-hidden ${
                      plan.popular 
                        ? "border-purple-500/50 scale-105 shadow-2xl shadow-purple-500/20" 
                        : "border-gray-800"
                    }`}
                    gradientColor={plan.popular ? "#8b5cf6" : "#374151"}
                  >
                    {plan.popular && <Meteors number={8} />}
                    {plan.popular && (
                      <Badge 
                        className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0"
                      >
                        Mais Popular
                      </Badge>
                    )}
                    
                    <div className="text-center mb-8">
                      <div className={`inline-flex p-3 rounded-full bg-gradient-to-r ${plan.gradient} mb-4`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      
                      <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                      <p className="text-gray-300 mb-4">{plan.description}</p>
                      
                      <div className="flex items-baseline justify-center mb-2">
                        <span className="text-4xl font-bold text-white">{plan.price}</span>
                        <span className="text-gray-300 ml-1">{plan.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                          <span className="text-gray-200">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto">
                      {plan.popular ? (
                        <ShimmerButton
                          className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
                          shimmerColor="#ffffff"
                        >
                          {plan.buttonText}
                        </ShimmerButton>
                      ) : (
                        <Button 
                          className="w-full py-3 bg-white text-black hover:bg-gray-100 transition-all duration-300 font-semibold"
                        >
                          {plan.buttonText}
                        </Button>
                      )}
                    </div>
                  </MagicCard>
                );
              })}
            </div>

            {/* Testimonials Section */}
            <div className="text-center mb-24">
              <h2 className="text-3xl font-bold mb-4 text-white">
                O que nossos clientes dizem
              </h2>
              <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
                Mais de 10.000 empresas confiam em nossa plataforma para crescer seus negócios
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto">
                <MagicCard className="p-6 text-left bg-gradient-to-br from-gray-900/50 to-gray-800/50">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
                      A
                    </div>
                    <div className="ml-3">
                      <h4 className="font-semibold text-white">Ana Silva</h4>
                      <p className="text-gray-400 text-sm">CEO, TechStart</p>
                    </div>
                  </div>
                  <p className="text-gray-200">
                    "A plataforma revolucionou nossa forma de trabalhar. O plano Profissional nos deu todas as ferramentas necessárias para escalar nosso negócio."
                  </p>
                </MagicCard>
                
                <MagicCard className="p-6 text-left bg-gradient-to-br from-purple-900/50 to-purple-800/50">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                      C
                    </div>
                    <div className="ml-3">
                      <h4 className="font-semibold text-white">Carlos Santos</h4>
                      <p className="text-gray-400 text-sm">CTO, InnovaCorp</p>
                    </div>
                  </div>
                  <p className="text-gray-200">
                    "O suporte 24/7 é excepcional. Sempre que precisamos, a equipe está lá para nos ajudar. Vale cada centavo do investimento."
                  </p>
                </MagicCard>
                
                <MagicCard className="p-6 text-left bg-gradient-to-br from-green-900/50 to-green-800/50">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                      M
                    </div>
                    <div className="ml-3">
                      <h4 className="font-semibold text-white">Maria Oliveira</h4>
                      <p className="text-gray-400 text-sm">Fundadora, DesignPro</p>
                    </div>
                  </div>
                  <p className="text-gray-200">
                    "Migrar para o plano Enterprise foi a melhor decisão. A segurança e as funcionalidades avançadas são impressionantes."
                  </p>
                </MagicCard>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="text-center mb-24">
              <h2 className="text-3xl font-bold mb-8">Perguntas Frequentes</h2>
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <MagicCard className="p-6 text-left bg-gray-900/50 border-gray-700">
                  <h3 className="text-xl font-semibold mb-3 text-white">Posso cancelar a qualquer momento?</h3>
                  <p className="text-gray-300">
                    Sim! Você pode cancelar sua assinatura a qualquer momento sem taxas de cancelamento.
                  </p>
                </MagicCard>
                
                <MagicCard className="p-6 text-left bg-gray-900/50 border-gray-700">
                  <h3 className="text-xl font-semibold mb-3 text-white">Há desconto para pagamento anual?</h3>
                  <p className="text-gray-300">
                    Oferecemos 20% de desconto para assinaturas anuais em todos os planos.
                  </p>
                </MagicCard>
                
                <MagicCard className="p-6 text-left bg-gray-900/50 border-gray-700">
                  <h3 className="text-xl font-semibold mb-3 text-white">Posso fazer upgrade do meu plano?</h3>
                  <p className="text-gray-300">
                    Claro! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento.
                  </p>
                </MagicCard>
                
                <MagicCard className="p-6 text-left bg-gray-900/50 border-gray-700">
                  <h3 className="text-xl font-semibold mb-3 text-white">Há período de teste gratuito?</h3>
                  <p className="text-gray-300">
                    Oferecemos 14 dias de teste gratuito para todos os planos, sem necessidade de cartão.
                  </p>
                </MagicCard>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <MagicCard className="p-12 max-w-2xl mx-auto relative overflow-hidden bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/30">
              <Meteors number={10} />
              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-4 text-white">
                  Ainda tem dúvidas?
                </h2>
                <p className="text-gray-300 mb-8">
                  Nossa equipe está pronta para ajudar você a escolher o melhor plano 
                  para suas necessidades específicas.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <ShimmerButton 
                    className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600"
                    shimmerColor="#ffffff"
                  >
                    Falar com Especialista
                  </ShimmerButton>
                </div>
              </div>
            </MagicCard>
          </div>

          {/* Footer Stats */}
          <div className="mt-16 text-center pb-12">
            <p className="text-gray-400 mb-4">Junte-se a mais de</p>
            <div className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              <NumberTicker value={10000} />+
            </div>
            <p className="text-gray-300 mt-2">empresas que já transformaram seus negócios</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
