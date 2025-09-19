import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Dumbbell, Clock, Target } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'

interface Exercise {
  id: string
  name: string
  sets: number
  reps: string
  rest: string
  notes?: string
}

interface WorkoutDay {
  id: string
  day: string
  muscle_groups: string[]
  exercises: Exercise[]
  estimated_duration: number
}

interface WorkoutPlan {
  id: string
  user_id: string
  name: string
  description: string
  workout_days: WorkoutDay[]
  created_at: string
}

export default function WorkoutTab() {
  const { user } = useAuth()
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchWorkoutPlan()
    }
  }, [user])

  const fetchWorkoutPlan = async () => {
    try {
      const { data, error } = await supabase
        .from('workout_plans')
        .select('*')
        .eq('user_id', user?.id)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(1)
        .single()

      if (error && error.code !== 'PGRST116') {
        throw error
      }

      setWorkoutPlan(data)
    } catch (error) {
      console.error('Error fetching workout plan:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando seu treino...</p>
        </div>
      </div>
    )
  }

  if (!workoutPlan) {
    return (
      <Card>
        <CardHeader className="text-center">
          <Dumbbell className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <CardTitle>Seu treino está sendo preparado</CardTitle>
          <CardDescription>
            Nossa IA está criando um plano de treino personalizado para você. 
            Isso pode levar alguns minutos. Volte em breve!
          </CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Workout Plan Overview */}
      <Card>
        <CardHeader>
          <CardTitle>{workoutPlan.name}</CardTitle>
          <CardDescription>{workoutPlan.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Target className="h-4 w-4" />
              <span>{workoutPlan.workout_days.length} dias por semana</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>
                {Math.round(
                  workoutPlan.workout_days.reduce((acc, day) => acc + day.estimated_duration, 0) / 
                  workoutPlan.workout_days.length
                )} min por treino
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Workout Days */}
      <div className="grid gap-6">
        {workoutPlan.workout_days.map((day) => (
          <Card key={day.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Dumbbell className="h-5 w-5" />
                  <span>{day.day}</span>
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">
                    <Clock className="h-3 w-3 mr-1" />
                    {day.estimated_duration} min
                  </Badge>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {day.muscle_groups.map((group, index) => (
                  <Badge key={index} variant="secondary">
                    {group}
                  </Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {day.exercises.map((exercise, index) => (
                  <div key={exercise.id}>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h4 className="font-medium">{exercise.name}</h4>
                        {exercise.notes && (
                          <p className="text-sm text-gray-600 mt-1">{exercise.notes}</p>
                        )}
                      </div>
                      <div className="text-right text-sm ml-4">
                        <div className="font-medium">
                          {exercise.sets} séries × {exercise.reps}
                        </div>
                        <div className="text-gray-600">
                          Descanso: {exercise.rest}
                        </div>
                      </div>
                    </div>
                    {index < day.exercises.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}