"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Gift, BarChart2, Settings, Flame, Timer, CheckSquare } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useRewardStore } from "@/store/useRewardStore";
import { useStatsStore } from "@/store/useStatsStore";

const NAV_ITEMS = [
  { name: "Focus", href: "/focus", icon: Timer },
  { name: "Tasks", href: "/tasks", icon: CheckSquare },
  { name: "Rewards", href: "/rewards", icon: Gift },
  { name: "Stats", href: "/stats", icon: BarChart2 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isHovered, setIsHovered] = useState(false);
  const { activeReward } = useRewardStore();
  const { streak } = useStatsStore();

  return (
    <motion.nav
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "hidden md:flex flex-col fixed top-0 left-0 h-screen z-40 transition-all duration-300 ease-in-out",
        "bg-[rgba(255,255,255,0.03)] border-r border-[rgba(255,255,255,0.07)] backdrop-blur-xl",
        isHovered ? "w-[220px]" : "w-[64px]"
      )}
    >
      <div className="flex-1 flex flex-col py-8 overflow-hidden w-full">
        {/* Brand */}
        <div className="px-5 mb-8 flex items-center h-8">
          <div className="w-6 h-6 rounded bg-gradient-to-tr from-[#7c6fcd] to-[#a194f5] flex-shrink-0" />
          <span className={cn(
            "ml-3 font-semibold text-lg text-white whitespace-nowrap transition-opacity duration-300",
            isHovered ? "opacity-100" : "opacity-0"
          )}>
            FocusForge
          </span>
        </div>

        {/* Nav Links */}
        <div className="flex flex-col space-y-2 mt-4 px-3 w-full">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link key={item.name} href={item.href} className="relative outline-none group w-full">
                <div className={cn(
                  "flex items-center h-10 w-full rounded-lg transition-colors duration-200 relative overflow-hidden",
                  isActive ? "bg-transparent" : "hover:bg-white/5"
                )}>
                  {isActive && (
                    <>
                      <div className="absolute left-[-1px] top-1/2 -translate-y-1/2 w-1 h-6 bg-[#7c6fcd] rounded-r-full" />
                      <div className="absolute inset-0 bg-[#7c6fcd]/10 blur-md" />
                    </>
                  )}
                  
                  <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 relative z-10">
                    <item.icon className={cn(
                      "w-5 h-5 transition-colors duration-200",
                      isActive ? "text-[#7c6fcd] drop-shadow-[0_0_8px_rgba(124,111,205,0.5)]" : "text-[#6b6b80] group-hover:text-white/80"
                    )} />
                  </div>
                  <span className={cn(
                    "ml-1 font-medium whitespace-nowrap transition-all duration-300 relative z-10",
                    isActive ? "text-white" : "text-[#6b6b80] group-hover:text-white/80",
                    isHovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 w-0 hidden"
                  )}>
                    {item.name}
                  </span>
                  
                  {item.name === "Rewards" && activeReward && (
                    <span className={cn(
                      "ml-auto text-[10px] font-bold text-green-400 tabular-nums bg-green-500/10 px-1.5 py-0.5 rounded-full border border-green-500/20 mr-2 transition-opacity duration-300",
                       isHovered ? "opacity-100" : "opacity-0 hidden"
                    )}>
                      {activeReward.minutesLeft}:{activeReward.secondsLeft.toString().padStart(2, '0')}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Streak Badge */}
        <div className="mt-auto px-3 pb-4 w-full">
          <div className={cn(
            "flex items-center h-10 rounded-lg bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] overflow-hidden transition-all duration-300 w-full",
            isHovered ? "px-3" : "justify-center px-0"
          )}>
             <Flame className="w-5 h-5 text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.4)] flex-shrink-0" />
             <span className={cn(
               "ml-2 font-medium text-sm text-white/90 whitespace-nowrap transition-opacity duration-300",
               isHovered ? "opacity-100" : "opacity-0 w-0 hidden"
             )}>
               {streak} Day Streak
             </span>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
