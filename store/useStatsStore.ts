import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface StatsState {
  dailyMinutes: Record<string, number>; 
  totalTasks: number;
  streak: number;
  lastActiveDate: string | null;

  addMinutes: (mins: number) => void;
  incrementTasks: () => void;
}

const getTodayStr = () => new Date().toISOString().split('T')[0];

export const useStatsStore = create<StatsState>()(
  persist(
    (set, get) => ({
      dailyMinutes: {},
      totalTasks: 0,
      streak: 0,
      lastActiveDate: null,

      addMinutes: (mins) => {
        const today = getTodayStr();
        const state = get();
        
        let newStreak = state.streak;
        if (state.lastActiveDate) {
          const lastDate = new Date(state.lastActiveDate);
          const todayDate = new Date(today);
          const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
          
          if (diffDays === 1) {
            newStreak += 1; // Continued streak
          } else if (diffDays > 1) {
            newStreak = 1; // Reset streak
          }
          // If diffDays === 0, streak remains same
        } else {
          newStreak = 1; // First day
        }

        const currentDaily = state.dailyMinutes[today] || 0;

        set({
          dailyMinutes: { ...state.dailyMinutes, [today]: currentDaily + mins },
          lastActiveDate: today,
          streak: newStreak
        });

        // Fire and forget server action to securely log into DB
        import('@/app/actions/stats').then((m) => {
          m.serverUpdateStats(mins, 0, today, newStreak);
        });
      },

      incrementTasks: () => set((state) => ({ totalTasks: state.totalTasks + 1 }))
    }),
    {
      name: 'focus-forge-stats'
    }
  )
);
