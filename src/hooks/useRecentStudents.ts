import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface RecentStudent {
  id: string;
  name: string;
  email: string;
  avatar: string;
  goal: string;
  progress: number;
  status: string;
  created_at: string;
}

export const useRecentStudents = (limit: number = 3) => {
  const [students, setStudents] = useState<RecentStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecentStudents = async () => {
      try {
        setLoading(true);
        
        // Buscar perfis mais recentes
        const { data: profiles, error: profilesError } = await supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(limit);

        if (profilesError) throw profilesError;

        if (profiles) {
          // Para cada perfil, buscar dados de progresso
          const studentsWithProgress = await Promise.all(
            profiles.map(async (profile) => {
              // Buscar entradas de peso para calcular progresso
              const { data: weightEntries } = await supabase
                .from('weight_entries')
                .select('weight, date')
                .eq('user_id', profile.id)
                .order('date', { ascending: true });

              let progress = 0;
              if (weightEntries && weightEntries.length >= 2) {
                const firstWeight = weightEntries[0].weight;
                const latestWeight = weightEntries[weightEntries.length - 1].weight;
                const weightLoss = firstWeight - latestWeight;
                // Assumindo meta de 10kg de perda de peso
                progress = Math.min(Math.max((weightLoss / 10) * 100, 0), 100);
              }

              // Determinar status baseado na atividade recente
              const thirtyDaysAgo = new Date();
              thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
              const isActive = new Date(profile.updated_at) > thirtyDaysAgo;

              // Mapear goal para português
              const goalMap: { [key: string]: string } = {
                'weight_loss': 'Perda de peso',
                'muscle_gain': 'Ganho de massa',
                'body_recomposition': 'Definição muscular'
              };

              // Gerar avatar baseado no nome
              const nameInitials = profile.email.split('@')[0];
              const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(nameInitials)}&background=7c3aed&color=fff&size=150`;

              return {
                id: profile.id,
                name: nameInitials.charAt(0).toUpperCase() + nameInitials.slice(1),
                email: profile.email,
                avatar: avatarUrl,
                goal: goalMap[profile.goal] || 'Objetivo não definido',
                progress: Math.round(progress),
                status: isActive ? 'Ativo' : 'Inativo',
                created_at: profile.created_at
              };
            })
          );

          setStudents(studentsWithProgress);
        }
        
      } catch (err) {
        console.error('Erro ao buscar alunos recentes:', err);
        setError('Erro ao carregar alunos recentes');
      } finally {
        setLoading(false);
      }
    };

    fetchRecentStudents();
  }, [limit]);

  return { students, loading, error };
};