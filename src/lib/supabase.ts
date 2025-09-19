import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables:', {
    url: !!supabaseUrl,
    key: !!supabaseAnonKey
  })
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
)

export type ActivityLevel = 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active'
export type Goal = 'weight_loss' | 'muscle_gain' | 'body_recomposition'

export interface UserProfile {
  id: string
  email: string
  weight: number | null
  height: number | null
  activity_level: ActivityLevel | null
  goal: Goal | null
  created_at: string
  updated_at: string
}

export interface Student {
  id: string
  user_id: string
  name: string | null
  email: string
  phone: string | null
  age: number | null
  status: string
  created_at: string
  updated_at: string
}

export interface WeightEntry {
  id: string
  user_id: string
  weight: number
  date: string
  created_at: string
}

export interface MeasurementEntry {
  id: string
  user_id: string
  chest?: number
  waist?: number
  hips?: number
  arms?: number
  thighs?: number
  date: string
  created_at: string
}