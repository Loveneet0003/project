"use client";

import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { useRewardStore, RewardConfig } from "@/store/useRewardStore";
import { sounds } from "@/lib/sounds";
import { cn } from "@/lib/utils";
import { memo } from "react";

interface Props {
  reward: RewardConfig;
}

export const RewardCard = memo(function RewardCard({ reward }: Props) {
  const { availableMinutes, availablePoints, activeReward, unlockReward } = useRewardStore();
  
  const isAffordable = availableMinutes >= reward.durationMins && availablePoints >= reward.costPts;
  const isActive = activeReward?.id === reward.id;

  const handleUnlock = () => {
    if (activeReward) return;
    sounds.clickSound();
    if (unlockReward(reward)) {
      if (typeof sounds.unlockSound === 'function') sounds.unlockSound();
    }
  };

  const formatTime = (totalSecs: number) => {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isActive ? { scale: [1, 1.04, 1] } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "relative flex flex-col p-5 bg-[rgba(255,255,255,0.02)] backdrop-blur-md rounded-2xl border transition-all duration-300 min-h-[220px]",
        isActive 
          ? "border-green-500/50 shadow-[0_0_20px_rgba(34,197,94,0.2)]" 
          : isAffordable 
            ? "border-[#7c6fcd]/50 shadow-[0_0_15px_rgba(124,111,205,0.1)] hover:bg-[rgba(255,255,255,0.04)]" 
            : "border-[rgba(255,255,255,0.05)] opacity-60 grayscale hover:grayscale-0"
      )}
    >
      {/* Locked Overlay Icon */}
      {!isAffordable && !isActive && (
        <motion.div 
          animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute top-4 right-4 text-[#6b6b80] w-8 h-8 flex items-center justify-center bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.1)] to-transparent bg-[length:200%_100%] rounded-full shadow-inner"
        >
          <Lock className="w-4 h-4" />
        </motion.div>
      )}

      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-2xl shadow-sm border border-white/5">
          {reward.icon}
        </div>
        <h3 className="text-white font-medium text-lg tracking-wide">{reward.name}</h3>
      </div>

      {/* Cost Info */}
      <div className="flex gap-6 mb-8">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-[#6b6b80] font-bold mb-1">Cost</span>
          <span className="text-sm font-medium text-[#c2bdf1]">{reward.costPts} pts</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-[#6b6b80] font-bold mb-1">Time</span>
          <span className="text-sm font-medium text-white">{reward.durationMins} min</span>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-auto">
        {isActive ? (
          <div className="w-full h-12 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
             <span className="text-green-400 font-bold tracking-widest tabular-nums animate-pulse">
               {formatTime(activeReward.minutesLeft * 60 + activeReward.secondsLeft)}
             </span>
          </div>
        ) : (
          <motion.button
            whileHover={isAffordable ? { scale: 1.02, boxShadow: "0 4px 20px rgba(124,111,205,0.4)" } : {}}
            whileTap={isAffordable ? { scale: 0.98 } : {}}
            onClick={handleUnlock}
            disabled={!isAffordable || !!activeReward}
            className={cn(
              "w-full h-12 rounded-full flex items-center justify-center text-xs font-bold tracking-widest uppercase transition-all duration-300",
              isAffordable 
                ? "bg-[#7c6fcd] text-white hover:bg-[#8b7ded] shadow-[0_4px_14px_rgba(124,111,205,0.2)]" 
                : "bg-white/5 text-[#6b6b80] cursor-not-allowed border border-white/5"
            )}
          >
            {isAffordable ? "Unlock" : "Locked"}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
});
