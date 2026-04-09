import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type TimerMode = 'focus' | 'break';

interface TimerSettings {
  focusMins: number;
  breakMins: number;
  rewardMinsPerSession: number;
}

interface TimerState {
  timeLeft: number;
  totalTime: number;
  isRunning: boolean;
  isPaused: boolean;
  mode: TimerMode;
  sessionsCompleted: number;
  settings: TimerSettings;

  start: () => void;
  pause: () => void;
  reset: () => void;
  tick: () => void;
  switchMode: (newMode: TimerMode) => void;
  completeSession: () => void;
  updateSettings: (newSettings: Partial<TimerSettings>) => void;
}

export const useTimerStore = create<TimerState>()(
  persist(
    (set, get) => ({
      settings: { focusMins: 25, breakMins: 5, rewardMinsPerSession: 10 },
      timeLeft: 25 * 60,
      totalTime: 25 * 60,
      isRunning: false,
      isPaused: false,
      mode: 'focus',
      sessionsCompleted: 0,

      start: () => set({ isRunning: true, isPaused: false }),
      pause: () => set({ isRunning: false, isPaused: true }),
      reset: () => {
        const { mode, settings } = get();
        const mins = mode === 'focus' ? settings.focusMins : settings.breakMins;
        set({ isRunning: false, isPaused: false, timeLeft: mins * 60, totalTime: mins * 60 });
      },
      tick: () => {
        const { timeLeft, isRunning } = get();
        if (!isRunning) return;
        if (timeLeft > 0) {
          set({ timeLeft: timeLeft - 1 });
        }
      },
      switchMode: (newMode) => {
        const { settings } = get();
        const mins = newMode === 'focus' ? settings.focusMins : settings.breakMins;
        set({ mode: newMode, isRunning: false, isPaused: false, timeLeft: mins * 60, totalTime: mins * 60 });
      },
      completeSession: () => {
        const { mode, sessionsCompleted, settings } = get();
        const nextMode = mode === 'focus' ? 'break' : 'focus';
        const mins = nextMode === 'focus' ? settings.focusMins : settings.breakMins;
        set({ 
          isRunning: false, 
          isPaused: false, 
          mode: nextMode, 
          timeLeft: mins * 60, 
          totalTime: mins * 60,
          sessionsCompleted: mode === 'focus' ? sessionsCompleted + 1 : sessionsCompleted 
        });
      },
      updateSettings: (newSettings) => set((state) => ({ 
        settings: { ...state.settings, ...newSettings }
      })),
    }),
    {
      name: 'focus-forge-timer',
      partialize: (state) => ({ 
        settings: state.settings,
        sessionsCompleted: state.sessionsCompleted
      }),
    }
  )
);
