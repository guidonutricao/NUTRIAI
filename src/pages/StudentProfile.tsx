import { useParams } from "react-router-dom";
import { MagicCard } from "@/components/ui/magic-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/navigation/Navbar";
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Calendar, 
  Weight, 
  Target, 
  Activity,
  MessageCircle,
  FileText,
  Camera,
  Download
} from "lucide-react";

const StudentProfile = () => {
  const { id } = useParams();
  
  // Mock data - em produção viria do Supabase
  const student = {
    id: 1,
    name: "Ana Silva",
    email: "ana.silva@email.com",
    phone: "(11) 99999-9999",
    age: 28,
    currentWeight: 68,
    targetWeight: 62,
    height: 165,
    goal: "Perda de peso",
    status: "Ativo",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    startDate: "2024-01-15",
    city: "São Paulo, SP",
    progress: 75,
    lastContact: "Hoje",
    restrictions: ["Lactose", "Glúten"],
    preferences: ["Vegetariano", "Baixo carboidrato"],
    bmi: 25.0,
    bodyFat: 22
  };

  const dietPlan = {
    calories: 1800,
    protein: 120,
    carbs: 180,
    fat: 60,
    meals: [
      {
        name: "Café da Manhã",
        time: "07:00",
        foods: ["2 ovos mexidos", "1 fatia de pão integral", "1 xícara de café", "1 banana"]
      },
      {
        name: "Lanche da Manhã", 
        time: "10:00",
        foods: ["1 iogurte natural", "1 colher de granola"]
      },
      {
        name: "Almoço",
        time: "12:30", 
        foods: ["150g peito de frango grelhado", "1 xícara de arroz integral", "Salada verde", "1 colher de azeite"]
      },
      {
        name: "Lanche da Tarde",
        time: "15:30",
        foods: ["1 maçã", "10 castanhas"]
      },
      {
        name: "Jantar",
        time: "19:00",
        foods: ["150g salmão grelhado", "Legumes refogados", "1 batata doce pequena"]
      }
    ]
  };

  const workoutPlan = {
    frequency: "5x por semana",
    duration: "60 minutos",
    type: "Hipertrofia + Cardio",
    exercises: [
      {
        day: "Segunda - Peito e Tríceps",
        exercises: ["Supino reto 4x12", "Supino inclinado 3x12", "Crucifixo 3x15", "Tríceps pulley 4x12", "Tríceps francês 3x12"]
      },
      {
        day: "Terça - Costas e Bíceps", 
        exercises: ["Puxada frontal 4x12", "Remada curvada 4x12", "Pullover 3x15", "Rosca direta 4x12", "Rosca martelo 3x12"]
      },
      {
        day: "Quarta - Pernas",
        exercises: ["Agachamento 4x15", "Leg press 4x15", "Extensora 3x15", "Flexora 3x15", "Panturrilha 4x20"]
      },
      {
        day: "Quinta - Ombros e Abdômen",
        exercises: ["Desenvolvimento 4x12", "Elevação lateral 4x15", "Elevação frontal 3x15", "Abdominais 4x20", "Prancha 3x1min"]
      },
      {
        day: "Sexta - Cardio",
        exercises: ["30min esteira", "15min bike", "Alongamento 15min"]
      }
    ]
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 pt-24">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button variant="ghost" className="mr-4 text-gray-400 hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <h1 className="text-3xl font-bold">Perfil do Aluno</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <MagicCard className="p-6 bg-gray-900/50 border-gray-700">
              <div className="text-center mb-6">
                <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-purple-500/30">
                  <AvatarImage src={student.avatar} alt={student.name} />
                  <AvatarFallback className="bg-purple-600 text-white text-2xl">
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-bold mb-2">{student.name}</h2>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  {student.status}
                </Badge>
              </div>

              <div className="space-y-4">
                <div className="flex items-center text-gray-300">
                  <Mail className="w-4 h-4 mr-3 text-gray-400" />
                  {student.email}
                </div>
                <div className="flex items-center text-gray-300">
                  <Phone className="w-4 h-4 mr-3 text-gray-400" />
                  {student.phone}
                </div>
                <div className="flex items-center text-gray-300">
                  <Calendar className="w-4 h-4 mr-3 text-gray-400" />
                  Início: {new Date(student.startDate).toLocaleDateString('pt-BR')}
                </div>
                <div className="flex items-center text-gray-300">
                  <Target className="w-4 h-4 mr-3 text-gray-400" />
                  {student.goal}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <h3 className="font-semibold mb-4">Progresso Geral</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Meta de Peso</span>
                    <span className="text-purple-400 font-semibold">{student.progress}%</span>
                  </div>
                  <Progress value={student.progress} className="h-2" />
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <Button className="flex-1 bg-purple-600 hover:bg-purple-700">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
            </MagicCard>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <MagicCard className="p-4 bg-blue-900/20 border-blue-700/30 text-center">
                <Weight className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                <p className="text-blue-400 text-sm">Peso Atual</p>
                <p className="text-xl font-bold text-white">{student.currentWeight}kg</p>
              </MagicCard>
              <MagicCard className="p-4 bg-green-900/20 border-green-700/30 text-center">
                <Target className="w-6 h-6 text-green-400 mx-auto mb-2" />
                <p className="text-green-400 text-sm">Meta</p>
                <p className="text-xl font-bold text-white">{student.targetWeight}kg</p>
              </MagicCard>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="diet" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-gray-900/50 border border-gray-700">
                <TabsTrigger value="diet" className="data-[state=active]:bg-purple-600">Dieta</TabsTrigger>
                <TabsTrigger value="workout" className="data-[state=active]:bg-purple-600">Treino</TabsTrigger>
                <TabsTrigger value="progress" className="data-[state=active]:bg-purple-600">Evolução</TabsTrigger>
                <TabsTrigger value="chat" className="data-[state=active]:bg-purple-600">Chat IA</TabsTrigger>
              </TabsList>

              <TabsContent value="diet" className="mt-6">
                <MagicCard className="p-6 bg-gray-900/50 border-gray-700">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold">Plano Alimentar</h3>
                    <Button variant="outline" className="border-gray-600 text-gray-300">
                      <Download className="w-4 h-4 mr-2" />
                      Exportar PDF
                    </Button>
                  </div>

                  {/* Macros */}
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-purple-900/20 rounded-lg border border-purple-700/30">
                      <p className="text-purple-400 text-sm">Calorias</p>
                      <p className="text-2xl font-bold text-white">{dietPlan.calories}</p>
                    </div>
                    <div className="text-center p-4 bg-blue-900/20 rounded-lg border border-blue-700/30">
                      <p className="text-blue-400 text-sm">Proteína</p>
                      <p className="text-2xl font-bold text-white">{dietPlan.protein}g</p>
                    </div>
                    <div className="text-center p-4 bg-green-900/20 rounded-lg border border-green-700/30">
                      <p className="text-green-400 text-sm">Carboidrato</p>
                      <p className="text-2xl font-bold text-white">{dietPlan.carbs}g</p>
                    </div>
                    <div className="text-center p-4 bg-orange-900/20 rounded-lg border border-orange-700/30">
                      <p className="text-orange-400 text-sm">Gordura</p>
                      <p className="text-2xl font-bold text-white">{dietPlan.fat}g</p>
                    </div>
                  </div>

                  {/* Meals */}
                  <div className="space-y-4">
                    {dietPlan.meals.map((meal, index) => (
                      <div key={index} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="font-semibold text-white">{meal.name}</h4>
                          <span className="text-purple-400 text-sm">{meal.time}</span>
                        </div>
                        <ul className="space-y-1">
                          {meal.foods.map((food, foodIndex) => (
                            <li key={foodIndex} className="text-gray-300 text-sm">• {food}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </MagicCard>
              </TabsContent>

              <TabsContent value="workout" className="mt-6">
                <MagicCard className="p-6 bg-gray-900/50 border-gray-700">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold">Plano de Treino</h3>
                    <Button variant="outline" className="border-gray-600 text-gray-300">
                      <Download className="w-4 h-4 mr-2" />
                      Exportar PDF
                    </Button>
                  </div>

                  {/* Workout Info */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-purple-900/20 rounded-lg border border-purple-700/30">
                      <p className="text-purple-400 text-sm">Frequência</p>
                      <p className="text-lg font-bold text-white">{workoutPlan.frequency}</p>
                    </div>
                    <div className="text-center p-4 bg-blue-900/20 rounded-lg border border-blue-700/30">
                      <p className="text-blue-400 text-sm">Duração</p>
                      <p className="text-lg font-bold text-white">{workoutPlan.duration}</p>
                    </div>
                    <div className="text-center p-4 bg-green-900/20 rounded-lg border border-green-700/30">
                      <p className="text-green-400 text-sm">Tipo</p>
                      <p className="text-lg font-bold text-white">{workoutPlan.type}</p>
                    </div>
                  </div>

                  {/* Exercises */}
                  <div className="space-y-4">
                    {workoutPlan.exercises.map((day, index) => (
                      <div key={index} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
                        <h4 className="font-semibold text-white mb-3">{day.day}</h4>
                        <ul className="space-y-1">
                          {day.exercises.map((exercise, exerciseIndex) => (
                            <li key={exerciseIndex} className="text-gray-300 text-sm">• {exercise}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </MagicCard>
              </TabsContent>

              <TabsContent value="progress" className="mt-6">
                <MagicCard className="p-6 bg-gray-900/50 border-gray-700">
                  <h3 className="text-xl font-bold mb-6">Evolução do Aluno</h3>
                  <div className="text-center py-12">
                    <Activity className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">Gráficos de evolução em desenvolvimento</p>
                    <p className="text-gray-500 text-sm mt-2">Aqui serão exibidos gráficos de peso, medidas e fotos de progresso</p>
                  </div>
                </MagicCard>
              </TabsContent>

              <TabsContent value="chat" className="mt-6">
                <MagicCard className="p-6 bg-gray-900/50 border-gray-700">
                  <h3 className="text-xl font-bold mb-6">Histórico de Conversas IA</h3>
                  <div className="text-center py-12">
                    <MessageCircle className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">Interface de chat em desenvolvimento</p>
                    <p className="text-gray-500 text-sm mt-2">Aqui será exibido o histórico de conversas automáticas via WhatsApp</p>
                  </div>
                </MagicCard>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;