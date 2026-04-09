"use client";

import { motion } from "framer-motion";
import { PomodoroTimer } from "@/components/timer/PomodoroTimer";

export default function FocusPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex-1 flex flex-col h-full items-center justify-center relative p-6"
    >
      <PomodoroTimer />
    </motion.div>
  );
}
