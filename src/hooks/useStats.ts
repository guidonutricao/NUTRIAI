import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface Stats {
  totalStudents: number;
  activeStudents: number;
  completedGoals: number;
  successRate: number;
}

export const useStats = () => {
  const [stats, setStats] = useState<Stats>({
    totalStudents: 0,
    activeStudents: 0,
    completedGoals: 0,
    successRate: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        
        // Buscar total de alunos
        const { count: totalStudents } = await supabase
          .from('profiles')
          .select('*', { count: 'exact', head: true });

        // Buscar alunos ativos (que fizeram login nos últimos 30 dias)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        
        const { count: activeStudents } = await supabase
          .from('profiles')
          .select('*', { count: 'exact', head: true })
          .gte('updated_at', thirtyDaysAgo.toISOString());

        // Buscar metas concluídas (alunos que atingiram progresso >= 90%)
        const { data: weightEntries } = await supabase
          .from('weight_entries')
          .select('user_id, weight, date')
          .order('date', { ascending: false });

        // Calcular progresso baseado na diferença de peso
        let completedGoals = 0;
        const userProgress: { [key: string]: number } = {};
        
        if (weightEntries) {
          // Agrupar por usuário e calcular progresso
          const userWeights: { [key: string]: { first: number; latest: number } } = {};
          
          weightEntries.forEach(entry => {
            if (!userWeights[entry.user_id]) {
              userWeights[entry.user_id] = { first: entry.weight, latest: entry.weight };
            } else {
              userWeights[entry.user_id].latest = entry.weight;
            }
          });

          // Calcular progresso (assumindo meta de perda de peso de 10kg)
          Object.entries(userWeights).forEach(([userId, weights]) => {
            const weightLoss = weights.first - weights.latest;
            const progress = Math.min((weightLoss / 10) * 100, 100); // Meta de 10kg
            userProgress[userId] = Math.max(progress, 0);
            
            if (progress >= 90) {
              completedGoals++;
            }
          });
        }

        // Calcular taxa de sucesso
        const successRate = totalStudents ? Math.round((completedGoals / totalStudents) * 100) : 0;

        setStats({
          totalStudents: totalStudents || 0,
          activeStudents: activeStudents || 0,
          completedGoals,
          successRate
        });
        
      } catch (err) {
        console.error('Erro ao buscar estatísticas:', err);
        setError('Erro ao carregar estatísticas');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { stats, loading, error };
};