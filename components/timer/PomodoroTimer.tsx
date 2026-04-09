"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { useTimerStore } from "@/store/useTimerStore";
import { useStatsStore } from "@/store/useStatsStore";
import { useRewardStore } from "@/store/useRewardStore";
import { sounds } from "@/lib/sounds";
import { Play, Pause, RotateCw, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

export function PomodoroTimer() {
  const { 
    timeLeft, totalTime, isRunning, mode, sessionsCompleted,
    start, pause, reset, tick, switchMode, completeSession 
  } = useTimerStore();
  
  const { earnMinutes } = useRewardStore();
  const { addMinutes } = useStatsStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        const state = useTimerStore.getState();
        if (state.timeLeft <= 0) {
          const finishedMode = state.mode;
          
          sounds.completionSound();
          
          if (finishedMode === 'focus') {
             earnMinutes(state.settings.rewardMinsPerSession);
             addMinutes(state.settings.focusMins);
          }
          completeSession();
        } else {
          tick();
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, earnMinutes, completeSession, tick, addMinutes]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === " ") {
        const activeTag = document.activeElement?.tagName;
        if (activeTag !== "INPUT" && activeTag !== "TEXTAREA") {
          e.preventDefault();
          if (isRunning) {
            pause();
            sounds.clickSound();
          } else {
            start();
            sounds.clickSound();
          }
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isRunning, start, pause]);

  const toggleTimer = () => {
    sounds.clickSound();
    if (isRunning) {
      pause();
    } else {
      start();
    }
  };

  const skipSession = () => {
    sounds.clickSound();
    switchMode(mode === 'focus' ? 'break' : 'focus');
  };

  const resetTimer = () => {
    sounds.clickSound();
    reset();
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const fraction = totalTime > 0 ? timeLeft / totalTime : 0;
  
  const animatedFraction = useSpring(fraction, {
    stiffness: 40,
    damping: 15,
  });
  
  useEffect(() => {
    animatedFraction.set(fraction);
  }, [fraction, animatedFraction]);

  const strokeDashoffset = useTransform(animatedFraction, [0, 1], [circumference, 0]);

  if (!mounted) return null; // Prevent hydration mismatch

  return (
    <div className="relative flex flex-col items-center justify-center flex-1 w-full overflow-hidden">
      {/* Background Pulse */}
      <motion.div 
        className="absolute inset-0 pointer-events-none flex items-center justify-center top-[-10%]"
        animate={isRunning ? { scale: [1, 1.05, 1], opacity: [0.06, 0.1, 0.06] } : { scale: 1, opacity: 0.06 }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#7c6fcd] to-[#a78bfa] blur-[100px]" />
      </motion.div>

      {/* Timer Ring */}
      <div className="relative flex flex-col items-center justify-center z-10 w-[280px] h-[280px]">
        <svg width="280" height="280" className="absolute transform -rotate-90">
          <circle 
            cx="140" cy="140" r={radius}
            fill="transparent"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="6"
          />
          <motion.circle 
            cx="140" cy="140" r={radius}
            fill="transparent"
            stroke="url(#timerGradient)"
            strokeWidth="6"
            strokeLinecap="round"
            style={{ strokeDasharray: circumference, strokeDashoffset }}
          />
          <defs>
            <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c6fcd" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
        </svg>

        <div className="flex flex-col items-center text-center mt-2">
          <span className="text-white text-[52px] font-light tracking-wider tabular-nums leading-none">
            {formatTime(timeLeft)}
          </span>
          <span className="text-[#6b6b80] mt-2 text-sm uppercase tracking-[0.1em] font-medium">
            {mode === 'focus' ? 'Focus Session' : 'Break Time'}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-6 mt-12 z-10">
        <motion.button
          aria-label="Reset Timer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetTimer}
          className="w-12 h-12 flex items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] hover:bg-white/5 text-[#6b6b80] hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#7c6fcd] focus:outline-none"
        >
          <RotateCw className="w-5 h-5" />
        </motion.button>

        <motion.button
          aria-label={isRunning ? "Pause Timer" : "Start Timer"}
          whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(124,111,205,0.3)" }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTimer}
          className="w-32 h-14 flex items-center justify-center space-x-2 rounded-full bg-[#7c6fcd] text-white shadow-[0_0_15px_rgba(124,111,205,0.15)] focus-visible:ring-2 focus-visible:ring-white focus:outline-none"
        >
          {isRunning ? (
            <>
              <Pause className="w-5 h-5 fill-current" />
              <span className="font-medium tracking-wide">PAUSE</span>
            </>
          ) : (
            <>
              <Play className="w-5 h-5 fill-current ml-1" />
              <span className="font-medium tracking-wide">START</span>
            </>
          )}
        </motion.button>

        <motion.button
          aria-label="Skip Session"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={skipSession}
          className="w-12 h-12 flex items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] hover:bg-white/5 text-[#6b6b80] hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#7c6fcd] focus:outline-none"
        >
          <SkipForward className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Session Dots */}
      <div className="flex items-center space-x-3 mt-10 z-10">
        {[0, 1, 2, 3].map((idx) => {
          const focusSessions = sessionsCompleted;
          const cycleCompleted = idx < (focusSessions % 4);
          const isCurrent = idx === (focusSessions % 4) && mode === 'focus';
          return (
            <motion.div
              key={idx}
              initial={false}
              animate={{ 
                scale: isCurrent && isRunning ? [1, 1.2, 1] : 1,
                opacity: cycleCompleted ? 1 : isCurrent ? 0.7 : 0.2
              }}
              transition={isCurrent && isRunning ? { duration: 2, repeat: Infinity } : { duration: 0.3 }}
              className={cn(
                "w-2 h-2 rounded-full",
                cycleCompleted || isCurrent ? 'bg-[#7c6fcd]' : 'bg-white'
              )}
              style={{
                boxShadow: cycleCompleted || isCurrent ? '0 0 8px rgba(124,111,205,0.6)' : 'none'
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
