import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'
import { LogOut, User, Utensils, Dumbbell, MessageCircle, TrendingUp } from 'lucide-react'
import DietTab from '@/components/dashboard/DietTab'
import WorkoutTab from '@/components/dashboard/WorkoutTab'
import ChatTab from '@/components/dashboard/ChatTab'
import ProgressTab from '@/components/dashboard/ProgressTab'

export default function Dashboard() {
  const { user, profile, signOut } = useAuth()
  const [activeTab, setActiveTab] = useState('diet')

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  if (!user || !profile) {
    return <div>Carregando...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-900">
                Olá, {user.email?.split('@')[0]}!
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <User className="h-4 w-4" />
                <span>{profile.weight}kg • {profile.height}cm</span>
              </div>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="diet" className="flex items-center space-x-2">
              <Utensils className="h-4 w-4" />
              <span>Dieta</span>
            </TabsTrigger>
            <TabsTrigger value="workout" className="flex items-center space-x-2">
              <Dumbbell className="h-4 w-4" />
              <span>Treino</span>
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center space-x-2">
              <MessageCircle className="h-4 w-4" />
              <span>Chat</span>
            </TabsTrigger>
            <TabsTrigger value="progress" className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4" />
              <span>Evolução</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="diet">
            <DietTab />
          </TabsContent>

          <TabsContent value="workout">
            <WorkoutTab />
          </TabsContent>

          <TabsContent value="chat">
            <ChatTab />
          </TabsContent>

          <TabsContent value="progress">
            <ProgressTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}