"use client";

import { useEffect } from "react";
import { serverFetchAllData } from "@/app/actions/sync";
import { useTaskStore } from "@/store/useTaskStore";
import { useStatsStore } from "@/store/useStatsStore";
import { useRewardStore } from "@/store/useRewardStore";

export function DatabaseSync() {
  useEffect(() => {
    async function syncData() {
      const data = await serverFetchAllData();
      if (!data) return;

      // Hydrate Zustand with Database Truth
      useTaskStore.setState({ tasks: data.tasks.map(t => ({...t, createdAt: t.createdAt.getTime(), difficulty: t.difficulty as 'easy'|'medium'|'hard', tags: []})) });
      
      useStatsStore.setState({
        streak: data.stats.streak,
        totalTasks: data.stats.totalTasks,
        lastActiveDate: data.stats.lastActiveDate,
      });

      useRewardStore.setState({
        availableMinutes: data.stats.availableMinutes,
        availablePoints: data.stats.availablePoints,
      });
    }

    syncData();
  }, []);

  return null;
}
