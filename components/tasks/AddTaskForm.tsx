"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTaskStore, TaskDifficulty } from "@/store/useTaskStore";
import { sounds } from "@/lib/sounds";
import { cn } from "@/lib/utils";

export function AddTaskForm() {
  const [title, setTitle] = useState("");
  const [difficulty, setDifficulty] = useState<TaskDifficulty>("medium");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { addTask } = useTaskStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title.trim(), difficulty);
    sounds.clickSound();
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full flex items-center bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] rounded-full h-14 backdrop-blur-xl shadow-lg pl-5 pr-2 focus-within:border-[#7c6fcd]/50 transition-colors">
      <input 
        type="text" 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a task..."
        className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-[#6b6b80] text-sm md:text-base mr-3"
      />
      
      <div className="relative">
        <button 
          type="button"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className={cn(
            "text-[10px] px-3 py-1.5 rounded-full mr-2 transition-colors duration-200 uppercase font-bold tracking-widest border border-[rgba(255,255,255,0.05)] focus:outline-none",
            difficulty === 'easy' ? "text-green-400 bg-green-500/10 hover:bg-green-500/20" :
            difficulty === 'medium' ? "text-amber-400 bg-amber-500/10 hover:bg-amber-500/20" :
            "text-red-400 bg-red-500/10 hover:bg-red-500/20"
          )}
        >
          {difficulty}
        </button>

        <AnimatePresence>
          {isDropdownOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -5, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -5, scale: 0.95 }}
              className="absolute right-2 top-full mt-2 w-32 bg-[#111118] border border-[rgba(255,255,255,0.07)] rounded-xl py-1 z-50 shadow-xl"
            >
              {(['easy', 'medium', 'hard'] as const).map(level => (
                <button
                  key={level}
                  type="button"
                  onClick={() => { setDifficulty(level); setIsDropdownOpen(false); sounds.clickSound(); }}
                  className={cn(
                    "w-full text-left px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-colors hover:bg-white/5",
                    level === 'easy' ? "text-green-400" :
                    level === 'medium' ? "text-amber-400" :
                    "text-red-400"
                  )}
                >
                  {level}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        type="submit"
        disabled={!title.trim()}
        className="w-10 h-10 rounded-full bg-[#7c6fcd] flex items-center justify-center text-white shadow-[0_0_12px_rgba(124,111,205,0.3)] disabled:opacity-50 disabled:shadow-none focus:outline-none flex-shrink-0"
      >
        <Plus className="w-5 h-5" />
      </motion.button>
    </form>
  );
}
