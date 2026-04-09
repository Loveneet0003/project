"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRewardStore } from "@/store/useRewardStore";
import { sounds } from "@/lib/sounds";

export function ActiveRewardModal() {
  const { activeReward, revokeReward } = useRewardStore();
  const [showFinished, setShowFinished] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (activeReward) {
      if (activeReward.minutesLeft === 0 && activeReward.secondsLeft === 0) {
        if (typeof sounds.rewardEndSound === 'function') sounds.rewardEndSound();
        setShowFinished(true);
        setTimeout(() => {
          revokeReward();
          setShowFinished(false);
        }, 3000);
      }
    }
  }, [activeReward, revokeReward]);

  if (!mounted || (!activeReward && !showFinished)) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: "100%" }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: "100%" }}
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0f]/95 backdrop-blur-2xl px-6"
      >
        {!showFinished && activeReward ? (
          <div className="flex flex-col items-center text-center">
            <span className="text-6xl mb-6">{
               useRewardStore.getState().rewards.find(r => r.id === activeReward.id)?.icon || '⭐'
            }</span>
            <h2 className="text-3xl font-light text-white mb-2">
              Enjoy your <span className="text-[#7c6fcd] font-semibold">{activeReward.name}</span> session
            </h2>
            <p className="text-[#6b6b80] tracking-widest uppercase mb-12">
              Stay disconnected. Recharge your focus.
            </p>

            <div className="text-8xl tabular-nums tracking-tighter font-light text-white mb-12 flex items-center justify-center">
              {activeReward.minutesLeft.toString().padStart(2, '0')}:
              {activeReward.secondsLeft.toString().padStart(2, '0')}
            </div>

            <button
              onClick={() => { revokeReward(); sounds.clickSound(); }}
              className="px-8 py-3 rounded-full border border-white/10 text-white/50 hover:text-white hover:bg-white/5 transition-colors uppercase tracking-widest text-sm font-bold"
            >
              End Early
            </button>
          </div>
        ) : (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center text-center"
          >
            <h2 className="text-5xl font-bold text-[#c2bdf1] mb-4">Time&apos;s Up!</h2>
            <p className="text-[#6b6b80] uppercase tracking-widest">Back to work.</p>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
