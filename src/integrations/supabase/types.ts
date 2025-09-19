export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      activity_level_enum: {
        Row: {
          created_at: string | null
          id: string
          light_active: boolean | null
          moderately_active: boolean | null
          sedentary: boolean | null
          very_active: boolean | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          light_active?: boolean | null
          moderately_active?: boolean | null
          sedentary?: boolean | null
          very_active?: boolean | null
        }
        Update: {
          created_at?: string | null
          id?: string
          light_active?: boolean | null
          moderately_active?: boolean | null
          sedentary?: boolean | null
          very_active?: boolean | null
        }
        Relationships: []
      }
      ai_configurations: {
        Row: {
          created_at: string | null
          id: string
          student_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          student_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          student_id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      ai_message_type_enum: {
        Row: {
          created_at: string | null
          heavy_feedback: boolean | null
          id: string
          organized_adjustment: boolean | null
          reminders: boolean | null
          type: string
        }
        Insert: {
          created_at?: string | null
          heavy_feedback?: boolean | null
          id?: string
          organized_adjustment?: boolean | null
          reminders?: boolean | null
          type: string
        }
        Update: {
          created_at?: string | null
          heavy_feedback?: boolean | null
          id?: string
          organized_adjustment?: boolean | null
          reminders?: boolean | null
          type?: string
        }
        Relationships: []
      }
      ai_messages: {
        Row: {
          ai_id: string
          content: string
          created_at: string | null
          id: string
          message_type: string | null
          send_status: string | null
          sent_date: string | null
          student_id: string
          updated_at: string | null
        }
        Insert: {
          ai_id: string
          content: string
          created_at?: string | null
          id?: string
          message_type?: string | null
          send_status?: string | null
          sent_date?: string | null
          student_id: string
          updated_at?: string | null
        }
        Update: {
          ai_id?: string
          content?: string
          created_at?: string | null
          id?: string
          message_type?: string | null
          send_status?: string | null
          sent_date?: string | null
          student_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      data_plans: {
        Row: {
          ai_id: string
          created_at: string | null
          daily_eating_schedule: string | null
          description: string | null
          diet_data: string | null
          id: string
          pdf_url: string | null
          status: string | null
          student_id: string
          updated_at: string | null
        }
        Insert: {
          ai_id: string
          created_at?: string | null
          daily_eating_schedule?: string | null
          description?: string | null
          diet_data?: string | null
          id?: string
          pdf_url?: string | null
          status?: string | null
          student_id: string
          updated_at?: string | null
        }
        Update: {
          ai_id?: string
          created_at?: string | null
          daily_eating_schedule?: string | null
          description?: string | null
          diet_data?: string | null
          id?: string
          pdf_url?: string | null
          status?: string | null
          student_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "data_plans_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      gender_enum: {
        Row: {
          created_at: string | null
          female: boolean | null
          id: string
          male: boolean | null
          other: string | null
        }
        Insert: {
          created_at?: string | null
          female?: boolean | null
          id?: string
          male?: boolean | null
          other?: string | null
        }
        Update: {
          created_at?: string | null
          female?: boolean | null
          id?: string
          male?: boolean | null
          other?: string | null
        }
        Relationships: []
      }
      message_frequency_enum: {
        Row: {
          created_at: string | null
          frequency: number
          id: string
          name: string
          weekly: number
        }
        Insert: {
          created_at?: string | null
          frequency: number
          id?: string
          name: string
          weekly: number
        }
        Update: {
          created_at?: string | null
          frequency?: number
          id?: string
          name?: string
          weekly?: number
        }
        Relationships: []
      }
      message_send_status_enum: {
        Row: {
          created_at: string | null
          failed: boolean | null
          id: string
          pending: boolean | null
          read: boolean | null
          sent: boolean | null
        }
        Insert: {
          created_at?: string | null
          failed?: boolean | null
          id?: string
          pending?: boolean | null
          read?: boolean | null
          sent?: boolean | null
        }
        Update: {
          created_at?: string | null
          failed?: boolean | null
          id?: string
          pending?: boolean | null
          read?: boolean | null
          sent?: boolean | null
        }
        Relationships: []
      }
      plan_adjustments: {
        Row: {
          adjustment_data: string | null
          adjustment_date: string | null
          ai_id: string
          daily_eating_schedule: string | null
          id: string
          progress_at: string | null
          season_for_adjustment: string | null
          student_id: string
          updated_at: string | null
        }
        Insert: {
          adjustment_data?: string | null
          adjustment_date?: string | null
          ai_id: string
          daily_eating_schedule?: string | null
          id?: string
          progress_at?: string | null
          season_for_adjustment?: string | null
          student_id: string
          updated_at?: string | null
        }
        Update: {
          adjustment_data?: string | null
          adjustment_date?: string | null
          ai_id?: string
          daily_eating_schedule?: string | null
          id?: string
          progress_at?: string | null
          season_for_adjustment?: string | null
          student_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "plan_adjustments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_progress: {
        Row: {
          ai_id: string
          body_measurements: string | null
          created_at: string | null
          id: string
          name_data: string | null
          photos_url: string | null
          sleep_quality: string | null
          student_id: string
          updated_at: string | null
          weight_kg: number | null
        }
        Insert: {
          ai_id: string
          body_measurements?: string | null
          created_at?: string | null
          id?: string
          name_data?: string | null
          photos_url?: string | null
          sleep_quality?: string | null
          student_id: string
          updated_at?: string | null
          weight_kg?: number | null
        }
        Update: {
          ai_id?: string
          body_measurements?: string | null
          created_at?: string | null
          id?: string
          name_data?: string | null
          photos_url?: string | null
          sleep_quality?: string | null
          student_id?: string
          updated_at?: string | null
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "student_progress_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          activity_level_id: string | null
          ai_id: string
          allergies_dislikes: string | null
          birth_date: string | null
          created_at: string | null
          diet_type: string | null
          email: string
          gender: string | null
          goal: string | null
          height_cm: number | null
          id: string
          medical_history: string | null
          message_prompt: string | null
          name: string
          password: string
          updated_at: string | null
          weight_kg: number | null
          wellness_date: string | null
        }
        Insert: {
          activity_level_id?: string | null
          ai_id: string
          allergies_dislikes?: string | null
          birth_date?: string | null
          created_at?: string | null
          diet_type?: string | null
          email: string
          gender?: string | null
          goal?: string | null
          height_cm?: number | null
          id?: string
          medical_history?: string | null
          message_prompt?: string | null
          name: string
          password: string
          updated_at?: string | null
          weight_kg?: number | null
          wellness_date?: string | null
        }
        Update: {
          activity_level_id?: string | null
          ai_id?: string
          allergies_dislikes?: string | null
          birth_date?: string | null
          created_at?: string | null
          diet_type?: string | null
          email?: string
          gender?: string | null
          goal?: string | null
          height_cm?: number | null
          id?: string
          medical_history?: string | null
          message_prompt?: string | null
          name?: string
          password?: string
          updated_at?: string | null
          weight_kg?: number | null
          wellness_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "students_activity_level_id_fkey"
            columns: ["activity_level_id"]
            isOneToOne: false
            referencedRelation: "activity_level_enum"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
