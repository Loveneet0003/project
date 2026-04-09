"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Timer, CheckSquare, Gift, BarChart2, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Focus", href: "/focus", icon: Timer },
  { name: "Tasks", href: "/tasks", icon: CheckSquare },
  { name: "Rewards", href: "/rewards", icon: Gift },
  { name: "Stats", href: "/stats", icon: BarChart2 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[rgba(10,10,15,0.85)] border-t border-[rgba(255,255,255,0.07)] backdrop-blur-xl">
      <div className="flex items-center justify-around h-16 px-2 pb-[env(safe-area-inset-bottom)]">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link key={item.name} href={item.href} className="relative flex flex-col items-center justify-center w-full h-full">
              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#7c6fcd] rounded-b-full shadow-[0_0_8px_rgba(124,111,205,0.5)]" />
              )}
              <div className="relative">
                {isActive && <div className="absolute inset-0 bg-[#7c6fcd] blur-[10px] opacity-40 rounded-full" />}
                <item.icon className={cn(
                  "w-6 h-6 mb-1 relative z-10 transition-colors duration-200",
                  isActive ? "text-[#7c6fcd]" : "text-[#6b6b80]"
                )} />
              </div>
              <span className={cn(
                "text-[10px] font-medium transition-colors duration-200",
                isActive ? "text-white" : "text-[#6b6b80]"
              )}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
