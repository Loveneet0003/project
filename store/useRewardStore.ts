import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface RewardConfig {
  id: string;
  name: string;
  icon: string;
  durationMins: number;
  costPts: number;
}

export interface ActiveReward {
  id: string;
  name: string;
  minutesLeft: number;
  secondsLeft: number; 
  totalSeconds: number;
}

interface RewardState {
  availableMinutes: number;
  availablePoints: number;
  activeReward: ActiveReward | null;
  rewards: RewardConfig[];
  
  earnMinutes: (mins: number) => void;
  earnPoints: (pts: number) => void;
  unlockReward: (reward: RewardConfig) => boolean;
  tickReward: () => void;
  revokeReward: () => void;
  addCustomReward: (reward: Omit<RewardConfig, 'id'>) => void;
}

export const useRewardStore = create<RewardState>()(
  persist(
    (set, get) => ({
      availableMinutes: 0,
      availablePoints: 0,
      activeReward: null,
      rewards: [
        { id: '1', name: 'Gaming', icon: '🎮', durationMins: 30, costPts: 30 },
        { id: '2', name: 'Watching', icon: '📺', durationMins: 60, costPts: 50 },
        { id: '3', name: 'Social', icon: '📱', durationMins: 15, costPts: 15 },
      ],
      // Note: The reward system is currently honor-based on web.
      // TODO: Add browser focus lock API enforcement or extension-based blocking when activeReward is null.

      earnMinutes: (mins) => set((state) => ({ availableMinutes: state.availableMinutes + mins })),
      earnPoints: (pts) => set((state) => ({ availablePoints: state.availablePoints + pts })),

      unlockReward: (reward) => {
        const state = get();
        if (state.activeReward !== null) return false; 
        if (state.availablePoints >= reward.costPts && state.availableMinutes >= reward.durationMins) {
          set({
            availablePoints: state.availablePoints - reward.costPts,
            availableMinutes: state.availableMinutes - reward.durationMins,
            activeReward: {
              id: reward.id,
              name: reward.name,
              minutesLeft: Math.max(0, reward.durationMins - 1),
              secondsLeft: 59,
              totalSeconds: reward.durationMins * 60
            }
          });
          
          import('@/app/actions/rewards').then((m) => {
            m.serverUnlockReward(reward.id, reward.name, reward.durationMins, reward.costPts);
          });
          
          return true;
        }
        return false;
      },

      tickReward: () => set((state) => {
        if (!state.activeReward) return state;
        let { minutesLeft, secondsLeft, totalSeconds } = state.activeReward;
        
        if (secondsLeft === 0) {
          if (minutesLeft === 0) {
            return { activeReward: null }; 
          }
          minutesLeft -= 1;
          secondsLeft = 59;
        } else {
          secondsLeft -= 1;
        }
        
        return {
          activeReward: { ...state.activeReward, minutesLeft, secondsLeft, totalSeconds }
        };
      }),

      revokeReward: () => set({ activeReward: null }),

      addCustomReward: (rewardData) => set((state) => ({
        rewards: [
          ...state.rewards, 
          { ...rewardData, id: Math.random().toString(36).substring(2, 9) }
        ]
      }))
    }),
    {
      name: 'focus-forge-rewards'
    }
  )
);
