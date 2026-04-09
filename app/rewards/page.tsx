"use client";

import { motion } from "framer-motion";
import { RewardList } from "@/components/rewards/RewardList";
import { useRewardStore } from "@/store/useRewardStore";

export default function RewardsPage() {
  const { availableMinutes, availablePoints } = useRewardStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex-1 flex flex-col h-full w-full px-4 md:px-10 relative overflow-y-auto custom-scrollbar pt-8"
    >
      <div className="pb-10 flex flex-col md:flex-row items-center md:items-end justify-between border-b border-[rgba(255,255,255,0.05)] mb-10 w-full max-w-4xl mx-auto gap-8 md:gap-0 block-shadow">
        
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-semibold tracking-tight text-white mb-2 shadow-[#7c6fcd]/20 drop-shadow-xl inline-flex relative">
            Reward Vault
            <div className="absolute -inset-1 bg-[#7c6fcd]/10 blur-xl rounded-full -z-10"></div>
          </h1>
          <p className="text-[#6b6b80] text-sm tracking-widest uppercase font-medium mt-2">Cash in your focus time.</p>
        </div>
        
        <div className="flex gap-10">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-[10px] uppercase font-bold text-[#6b6b80] tracking-[0.2em] mb-1">Available Time</span>
            <div className="text-3xl font-light text-white drop-shadow-[0_0_12px_rgba(124,111,205,0.4)]">
              {availableMinutes} <span className="text-[#7c6fcd] text-base font-medium">min</span>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <span className="text-[10px] uppercase font-bold text-[#6b6b80] tracking-[0.2em] mb-1">Points</span>
            <div className="text-3xl font-light text-white drop-shadow-[0_0_12px_rgba(124,111,205,0.4)] relative">
              {availablePoints}
              <div className="absolute -inset-2 bg-amber-400/5 blur-lg rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </div>

      <RewardList />
    </motion.div>
  );
}
