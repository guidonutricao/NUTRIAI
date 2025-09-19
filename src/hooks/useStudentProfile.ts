import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface StudentProfile {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  age: number | null;
  status: string;
  created_at: string;
}

export const useStudentProfile = () => {
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStudentProfile = async () => {
      try {
        setLoading(true);
        
        // Verificar se há usuário logado
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          setStudent(null);
          return;
        }

        // Buscar dados do estudante
        const { data: studentData, error: studentError } = await supabase
          .from('students')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (studentError && studentError.code !== 'PGRST116') {
          throw studentError;
        }

        setStudent(studentData);
        
      } catch (err) {
        console.error('Erro ao buscar perfil do estudante:', err);
        setError('Erro ao carregar perfil do estudante');
      } finally {
        setLoading(false);
      }
    };

    fetchStudentProfile();
  }, []);

  return { student, loading, error };
};