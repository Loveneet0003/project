import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TaskDifficulty = 'easy' | 'medium' | 'hard';

export interface Task {
  id: string;
  title: string;
  difficulty: TaskDifficulty;
  tags: string[];
  dueDate?: string;
  completed: boolean;
  createdAt: number;
}

interface TaskState {
  tasks: Task[];
  addTask: (title: string, difficulty: TaskDifficulty) => void;
  editTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  completeTask: (id: string) => void;
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set, get) => ({
      tasks: [],
      addTask: (title, difficulty) => {
        const newTask: Task = {
          id: Math.random().toString(36).substring(2, 9),
          title,
          difficulty,
          tags: [],
          completed: false,
          createdAt: Date.now(),
        };
        set({ tasks: [newTask, ...get().tasks] });
        // Async background sync
        import('@/app/actions/tasks').then((m) => {
          m.serverAddTask(newTask.id, newTask.title, newTask.difficulty, newTask.createdAt);
        });
      },
      editTask: (id, updates) => set((state) => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, ...updates } : t)
      })),
      deleteTask: (id) => {
        set((state) => ({ tasks: state.tasks.filter(t => t.id !== id) }));
        import('@/app/actions/tasks').then((m) => m.serverDeleteTask(id));
      },
      completeTask: (id) => {
        set((state) => ({
          tasks: state.tasks.map(t => t.id === id ? { ...t, completed: true } : t)
        }));
        import('@/app/actions/tasks').then((m) => m.serverCompleteTask(id));
      }
    }),
    { name: 'focus-forge-tasks' }
  )
);
