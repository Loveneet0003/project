"use client";

import React, { useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { ActiveRewardModal } from "@/components/rewards/ActiveRewardModal";
import { OnboardingModal } from "@/components/onboarding/OnboardingModal";
import { useRewardStore } from "@/store/useRewardStore";
import { DatabaseSync } from "@/components/sync/DatabaseSync";

export function MainLayout({ children }: { children: React.ReactNode }) {
  const { tickReward } = useRewardStore();

  useEffect(() => {
    const interval = setInterval(() => {
      // Fast check out of getState to avoid tight loops if not needed
      if (useRewardStore.getState().activeReward) {
        tickReward();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [tickReward]);

  return (
    <div className="flex min-h-screen w-full relative">
      <DatabaseSync />
      <div 
        className="pointer-events-none absolute inset-0 z-50 opacity-[0.015]" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />
      <OnboardingModal />
      <ActiveRewardModal />
      <Sidebar />
      <main className="flex-1 w-full transition-all duration-300 md:ml-[64px] pb-16 md:pb-0 relative flex flex-col">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
