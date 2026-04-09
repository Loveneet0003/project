"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

export function OnboardingModal() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hasSeen = localStorage.getItem("focus-forge-onboarded");
    if (!hasSeen) {
      const t = setTimeout(() => setShow(true), 500);
      return () => clearTimeout(t);
    }
  }, []);

  const handleStart = () => {
    localStorage.setItem("focus-forge-onboarded", "true");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0f]/80 backdrop-blur-md p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full max-w-md bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#7c6fcd]/20 blur-3xl rounded-full -mr-10 -mt-10 pointer-events-none" />
            
            <div className="w-12 h-12 rounded-xl bg-[#7c6fcd]/10 flex items-center justify-center mb-6">
               <Sparkles className="w-6 h-6 text-[#7c6fcd]" />
            </div>
            
            <h2 className="text-2xl tracking-tight font-semibold text-white mb-2">Welcome to FocusForge</h2>
            <p className="text-[#6b6b80] mb-8 leading-relaxed text-sm">
              Complete focus sessions to earn <strong>reward time</strong> and <strong>points</strong>. 
              Spend them in the Reward Vault for guilt-free downtime. Keep your streak alive!
            </p>
            
            <button
              onClick={handleStart}
              className="w-full bg-[#7c6fcd] text-white font-medium h-11 rounded-lg hover:bg-[#8e81df] transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Get Started
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
