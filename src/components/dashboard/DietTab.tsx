import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Clock, Utensils } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'

interface Meal {
  id: string
  name: string
  time: string
  foods: Array<{
    name: string
    quantity: string
    calories: number
    protein: number
    carbs: number
    fat: number
  }>
  total_calories: number
  total_protein: number
  total_carbs: number
  total_fat: number
}

interface DietPlan {
  id: string
  user_id: string
  meals: Meal[]
  daily_calories: number
  daily_protein: number
  daily_carbs: number
  daily_fat: number
  created_at: string
}

export default function DietTab() {
  const { user } = useAuth()
  const [dietPlan, setDietPlan] = useState<DietPlan | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchDietPlan()
    }
  }, [user])

  const fetchDietPlan = async () => {
    try {
      const { data, error } = await supabase
        .from('diet_plans')
        .select('*')
        .eq('user_id', user?.id)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(1)
        .single()

      if (error && error.code !== 'PGRST116') {
        throw error
      }

      setDietPlan(data)
    } catch (error) {
      console.error('Error fetching diet plan:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando sua dieta...</p>
        </div>
      </div>
    )
  }

  if (!dietPlan) {
    return (
      <Card>
        <CardHeader className="text-center">
          <Utensils className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <CardTitle>Sua dieta está sendo preparada</CardTitle>
          <CardDescription>
            Nossa IA está criando um plano alimentar personalizado para você. 
            Isso pode levar alguns minutos. Volte em breve!
          </CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Daily Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Resumo Diário</CardTitle>
          <CardDescription>Suas metas nutricionais para hoje</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{dietPlan.daily_calories}</div>
              <div className="text-sm text-gray-600">Calorias</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{dietPlan.daily_protein}g</div>
              <div className="text-sm text-gray-600">Proteína</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{dietPlan.daily_carbs}g</div>
              <div className="text-sm text-gray-600">Carboidratos</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{dietPlan.daily_fat}g</div>
              <div className="text-sm text-gray-600">Gorduras</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Meals */}
      <div className="grid gap-6">
        {dietPlan.meals.map((meal) => (
          <Card key={meal.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>{meal.name}</span>
                </CardTitle>
                <Badge variant="outline">{meal.time}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {meal.foods.map((food, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{food.name}</h4>
                        <p className="text-sm text-gray-600">{food.quantity}</p>
                      </div>
                      <div className="text-right text-sm">
                        <div className="font-medium">{food.calories} kcal</div>
                        <div className="text-gray-600">
                          P: {food.protein}g | C: {food.carbs}g | G: {food.fat}g
                        </div>
                      </div>
                    </div>
                    {index < meal.foods.length - 1 && <Separator />}
                  </div>
                ))}
                
                <Separator className="my-4" />
                
                <div className="flex justify-between items-center font-medium">
                  <span>Total da Refeição</span>
                  <div className="text-right">
                    <div>{meal.total_calories} kcal</div>
                    <div className="text-sm text-gray-600">
                      P: {meal.total_protein}g | C: {meal.total_carbs}g | G: {meal.total_fat}g
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}