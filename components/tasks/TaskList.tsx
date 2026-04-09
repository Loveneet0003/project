"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AddTaskForm } from "./AddTaskForm";
import { TaskItem } from "./TaskItem";
import { useTaskStore, TaskDifficulty, Task } from "@/store/useTaskStore";
import { cn } from "@/lib/utils";

type FilterType = "all" | TaskDifficulty;

export function TaskList() {
  const { tasks } = useTaskStore();
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredTasks = tasks.filter((t: Task) => filter === "all" || t.difficulty === filter);
  
  const activeTasks = filteredTasks.filter((t: Task) => !t.completed);
  const completedTasks = filteredTasks.filter((t: Task) => t.completed);

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col pt-4 pb-24 md:pb-8 h-full">
      <div className="mb-8 z-20 sticky top-0 bg-[#0a0a0f]/80 backdrop-blur-md pt-4 pb-2 -mx-4 px-4 md:mx-0 md:px-0">
        <AddTaskForm />
      </div>

      <div className="flex items-center space-x-2 mb-6 overflow-x-auto scrollbar-hide pb-2">
        {(["all", "easy", "medium", "hard"] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors border",
              filter === f 
                ? "bg-[#7c6fcd] text-white border-[#7c6fcd] shadow-[0_0_10px_rgba(124,111,205,0.4)]" 
                : "bg-[rgba(255,255,255,0.02)] text-[#6b6b80] border-[rgba(255,255,255,0.05)] hover:text-white hover:bg-white/5"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col mb-4 space-y-3 z-10 w-full relative">
        <AnimatePresence mode="popLayout">
          {activeTasks.length === 0 && (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-16 text-center w-full"
            >
              <div className="mx-auto w-16 h-16 rounded-full bg-[rgba(255,255,255,0.03)] flex items-center justify-center mb-4">
                <span className="text-2xl opacity-50">✨</span>
              </div>
              <h3 className="text-white font-medium mb-1">You&apos;re all caught up!</h3>
              <p className="text-[#6b6b80] text-sm">Add a task above to get started.</p>
            </motion.div>
          )}

          {activeTasks.map((task: Task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </AnimatePresence>
      </div>

      {completedTasks.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="h-px bg-[rgba(255,255,255,0.05)] flex-1" />
            <span className="text-[#6b6b80] text-xs font-bold tracking-[0.2em] uppercase">Completed ({completedTasks.length})</span>
            <div className="h-px bg-[rgba(255,255,255,0.05)] flex-1" />
          </div>
          
          <div className="flex flex-col space-y-3 opacity-60">
            {completedTasks.slice(0, 5).map((task: Task) => (
              <TaskItem key={task.id} task={task} />
            ))}
            {completedTasks.length > 5 && (
              <div className="text-center text-[#6b6b80] text-xs py-4 font-medium uppercase tracking-widest">
                + {completedTasks.length - 5} more archived
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
