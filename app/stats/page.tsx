"use client";

import { motion } from "framer-motion";
import { useStatsStore } from "@/store/useStatsStore";
import dynamic from "next/dynamic";
import { useMemo, useState, useEffect } from "react";

// Dynamically import recharts to reduce bundle size
const BarChart = dynamic(() => import("recharts").then(m => m.BarChart), { ssr: false });
const Bar = dynamic(() => import("recharts").then(m => m.Bar), { ssr: false });
const XAxis = dynamic(() => import("recharts").then(m => m.XAxis), { ssr: false });
const Tooltip = dynamic(() => import("recharts").then(m => m.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import("recharts").then(m => m.ResponsiveContainer), { ssr: false });
const YAxis = dynamic(() => import("recharts").then(m => m.YAxis), { ssr: false });
const Cell = dynamic(() => import("recharts").then(m => m.Cell), { ssr: false });

export default function StatsPage() {
  const { dailyMinutes, totalTasks, streak } = useStatsStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true) }, []);

  const chartData = useMemo(() => {
    // Show last 7 days
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      data.push({
        name: dayName,
        minutes: dailyMinutes[dateStr] || 0,
        isToday: i === 0
      });
    }
    return data;
  }, [dailyMinutes]);

  const totalMinutes = useMemo(() => Object.values(dailyMinutes).reduce((a, b) => a + b, 0), [dailyMinutes]);

  if (!mounted) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex-1 flex flex-col h-full w-full px-4 md:px-10 pt-8 pb-20 relative overflow-y-auto custom-scrollbar"
    >
      <div className="pb-8 flex flex-col border-b border-[rgba(255,255,255,0.05)] mb-8 w-full max-w-4xl mx-auto">
        <h1 className="text-3xl font-semibold tracking-tight text-white mb-2">My Stats</h1>
        <p className="text-[#6b6b80] text-sm tracking-widest uppercase font-medium mt-2">Track your focus execution.</p>
      </div>

      <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="p-6 bg-[rgba(255,255,255,0.02)] backdrop-blur-md rounded-2xl border border-[rgba(255,255,255,0.05)]">
          <h3 className="text-xs uppercase font-bold text-[#6b6b80] tracking-widest mb-2">Total Time</h3>
          <div className="text-4xl font-light text-white">
            {totalMinutes} <span className="text-xl text-[#7c6fcd] font-medium tracking-normal lowercase">min</span>
          </div>
        </div>
        
        <div className="p-6 bg-[rgba(255,255,255,0.02)] backdrop-blur-md rounded-2xl border border-[rgba(255,255,255,0.05)]">
          <h3 className="text-xs uppercase font-bold text-[#6b6b80] tracking-widest mb-2">Tasks Done</h3>
          <div className="text-4xl font-light text-white">
            {totalTasks}
          </div>
        </div>

        <div className="p-6 bg-[rgba(255,255,255,0.02)] backdrop-blur-md rounded-2xl border border-[rgba(255,255,255,0.05)] relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-2xl rounded-full -mr-10 -mt-10 pointer-events-none" />
           <h3 className="text-xs uppercase font-bold text-[#6b6b80] tracking-widest mb-2">Current Streak</h3>
           <div className="text-4xl font-light text-white flex items-center">
             {streak} <span className="text-xl text-orange-400/80 font-medium ml-2 tracking-normal lowercase">days</span>
           </div>
        </div>
      </div>

      <div className="w-full max-w-4xl mx-auto bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.05)] rounded-2xl p-6 h-[400px]">
        <h3 className="text-xs uppercase font-bold text-[#6b6b80] tracking-widest mb-8">Focus Time (Past 7 Days)</h3>
        <ResponsiveContainer width="100%" height="85%">
          <BarChart data={chartData}>
            <XAxis dataKey="name" stroke="#6b6b80" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#6b6b80" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.05)' }} 
              contentStyle={{ backgroundColor: '#111118', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
            />
            <Bar dataKey="minutes" radius={[6, 6, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.isToday ? "#7c6fcd" : "rgba(124, 111, 205, 0.4)"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

    </motion.div>
  );
}
