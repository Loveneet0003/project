"use client";

import { useRewardStore } from "@/store/useRewardStore";
import { RewardCard } from "./RewardCard";

export function RewardList() {
  const { rewards } = useRewardStore();

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rewards.map(reward => (
          <RewardCard key={reward.id} reward={reward} />
        ))}
      </div>
      
      <div className="text-center mt-12 pb-8">
        <p className="text-xs text-[#6b6b80] tracking-[0.2em] uppercase font-bold opacity-60 relative inline-block">
          Complete focus sessions or tasks to earn vault keys.
          <span className="absolute -bottom-2 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-[#7c6fcd]/30 to-transparent"></span>
        </p>
      </div>
    </div>
  );
}
