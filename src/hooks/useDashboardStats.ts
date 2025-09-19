import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface DashboardStats {
  activeDays: number;
  completedGoals: number;
  progressPercentage: number;
  currentWeight: number | null;
  targetWeight: number | null;
  weightLoss: number;
}

export const useDashboardStats = () => {
  const [stats, setStats] = useState<DashboardStats>({
    activeDays: 0,
    completedGoals: 0,
    progressPercentage: 0,
    currentWeight: null,
    targetWeight: null,
    weightLoss: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        setLoading(true);
        
        // Verificar se há usuário logado
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          // Se não há usuário logado, mostrar dados padrão sem erro
          setStats({
            activeDays: 0,
            completedGoals: 0,
            progressPercentage: 0,
            currentWeight: null,
            targetWeight: null,
            weightLoss: 0
          });
          return;
        }

        // Buscar perfil do usuário
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        // Se não há perfil, mostrar dados padrão
        if (!profile) {
          setStats({
            activeDays: 0,
            completedGoals: 0,
            progressPercentage: 0,
            currentWeight: null,
            targetWeight: null,
            weightLoss: 0
          });
          return;
        }

        // Calcular dias ativos (baseado em quando foi criado o perfil)
        const createdDate = new Date(profile.created_at);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - createdDate.getTime());
        const activeDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        // Buscar entradas de peso
        const { data: weightEntries } = await supabase
          .from('weight_entries')
          .select('weight, date')
          .eq('user_id', user.id)
          .order('date', { ascending: true });

        let currentWeight = profile.weight > 0 ? profile.weight : null;
        let weightLoss = 0;
        let progressPercentage = 0;

        if (weightEntries && weightEntries.length > 0) {
          const firstWeight = weightEntries[0].weight;
          const latestWeight = weightEntries[weightEntries.length - 1].weight;
          currentWeight = latestWeight;
          weightLoss = firstWeight - latestWeight;
          
          // Calcular progresso baseado na meta (assumindo meta de 10kg de perda)
          const targetWeightLoss = 10;
          progressPercentage = Math.min(Math.max((weightLoss / targetWeightLoss) * 100, 0), 100);
        } else if (profile.weight > 0) {
          // Se há peso no perfil mas não há entradas, usar peso do perfil
          currentWeight = profile.weight;
        }

        // Calcular metas concluídas (baseado no progresso)
        const completedGoals = progressPercentage >= 90 ? 1 : 0;

        // Calcular peso alvo (assumindo meta de perda de 10kg)
        const targetWeight = currentWeight ? currentWeight - 10 : null;

        setStats({
          activeDays,
          completedGoals,
          progressPercentage: Math.round(progressPercentage),
          currentWeight,
          targetWeight,
          weightLoss: Math.round(weightLoss * 10) / 10 // Arredondar para 1 casa decimal
        });
        
      } catch (err) {
        console.error('Erro ao buscar estatísticas do dashboard:', err);
        setError('Erro ao carregar dados do dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  return { stats, loading, error };
};