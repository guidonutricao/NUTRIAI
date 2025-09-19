import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface Student {
  id: string;
  name: string;
  email: string;
  weight_kg?: number;
  height_cm?: number;
  birth_date?: string;
  goal?: string;
  diet_type?: string;
  gender?: string;
  activity_level_id?: string;
  allergies_dislikes?: string;
  medical_history?: string;
  created_at: string;
  updated_at: string;
}

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: supabaseError } = await supabase
        .from('students')
        .select('*')
        .order('created_at', { ascending: false });

      if (supabaseError) {
        throw supabaseError;
      }

      setStudents(data || []);
    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao carregar alunos';
      setError(errorMessage);
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  };

  const getStudentProgress = (student: Student) => {
    // Calcular progresso baseado nos dados disponíveis
    let progress = 0;
    const fields = [
      student.weight_kg,
      student.height_cm,
      student.goal,
      student.diet_type,
      student.allergies_dislikes
    ];
    
    const completedFields = fields.filter(field => field !== null && field !== undefined && field !== '').length;
    progress = Math.round((completedFields / fields.length) * 100);
    
    return progress;
  };

  return {
    students,
    loading,
    error,
    refetch: fetchStudents,
    calculateAge,
    getStudentProgress
  };
}