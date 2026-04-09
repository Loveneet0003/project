"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0f] z-50 overflow-hidden">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-12 h-12 rounded-full border-2 border-[rgba(255,255,255,0.05)] border-t-[#7c6fcd]"
      />
    </div>
  );
}
