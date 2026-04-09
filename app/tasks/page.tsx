"use client";

import { motion } from "framer-motion";
import { TaskList } from "@/components/tasks/TaskList";

export default function TasksPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex-1 flex flex-col h-full w-full px-4 sm:px-6 relative"
    >
      <div className="pt-8 pb-2">
        <h1 className="text-3xl font-semibold tracking-tight text-white">Tasks</h1>
      </div>
      <TaskList />
    </motion.div>
  );
}
