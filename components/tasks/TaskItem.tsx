"use client";

import { motion, useAnimation } from "framer-motion";
import { Task, useTaskStore, TaskDifficulty } from "@/store/useTaskStore";
import { useStatsStore } from "@/store/useStatsStore";
import { useRewardStore } from "@/store/useRewardStore";
import { sounds } from "@/lib/sounds";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

import { memo } from "react";

const difficultyPoints: Record<TaskDifficulty, number> = {
  easy: 5,
  medium: 10,
  hard: 20
};

export const TaskItem = memo(function TaskItem({ task }: { task: Task }) {
  const { completeTask, deleteTask } = useTaskStore();
  const { earnPoints } = useRewardStore();
  const { incrementTasks } = useStatsStore();
  const controls = useAnimation();

  const handleComplete = async () => {
    if (task.completed) return;
    sounds.clickSound(); 
    
    // Animate a brief green flash
    await controls.start({ backgroundColor: "rgba(34, 197, 94, 0.1)", transition: { duration: 0.2 } });
    
    sounds.completionSound();
    earnPoints(difficultyPoints[task.difficulty]);
    incrementTasks();
    completeTask(task.id);
  };

  const handleDelete = () => {
    sounds.clickSound();
    deleteTask(task.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={controls}
      exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
      whileHover={{ backgroundColor: "rgba(255,255,255,0.03)" }}
      className="group flex flex-col sm:flex-row items-center justify-between p-4 bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.05)] rounded-xl w-full gap-3"
    >
      <div className="flex items-center space-x-4 overflow-hidden w-full sm:w-auto">
        <button 
          onClick={handleComplete}
          className="relative flex items-center justify-center w-6 h-6 rounded-full border border-[#6b6b80] hover:border-[#7c6fcd] transition-colors flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-[#7c6fcd]/50"
        >
          {task.completed && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute inset-0 bg-[#7c6fcd] rounded-full flex items-center justify-center"
            >
              <motion.svg 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.3 }}
                viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" 
                className="w-3.5 h-3.5"
              >
                <motion.polyline points="20 6 9 17 4 12" />
              </motion.svg>
            </motion.div>
          )}
        </button>
        
        <span className={cn(
          "text-sm md:text-base transition-colors truncate",
          task.completed ? "text-[#6b6b80] line-through decoration-[#6b6b80]/50" : "text-white"
        )}>
          {task.title}
        </span>
      </div>

      <div className="flex items-center w-full justify-between sm:w-auto space-x-3 flex-shrink-0 ml-0 sm:ml-4 pl-10 sm:pl-0">
        <button 
          onClick={handleDelete}
          className="sm:opacity-0 group-hover:opacity-100 transition-opacity p-1.5 text-[#6b6b80] hover:text-red-400 focus:outline-none"
        >
          <Trash2 className="w-4 h-4" />
        </button>

        <div className="flex items-center space-x-2">
          <span className={cn(
            "text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-full border border-[rgba(255,255,255,0.05)]",
            task.difficulty === 'easy' ? "text-green-400 bg-green-500/10" :
            task.difficulty === 'medium' ? "text-amber-400 bg-amber-500/10" :
            "text-red-400 bg-red-500/10"
          )}>
            {task.difficulty}
          </span>
          <span className="text-[10px] font-bold tracking-wider text-[#c2bdf1] bg-[#7c6fcd]/10 px-2.5 py-1 rounded-full border border-[#7c6fcd]/20">
            +{difficultyPoints[task.difficulty]} pts
          </span>
        </div>
      </div>
    </motion.div>
  );
});
