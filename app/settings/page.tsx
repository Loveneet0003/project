"use client";

import { motion } from "framer-motion";

export default function SettingsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="p-6 flex-1 flex flex-col"
    >
      <h1 className="text-3xl font-semibold mb-6 tracking-tight text-white">Settings</h1>
    </motion.div>
  );
}
