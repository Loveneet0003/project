"use server";

import { prisma } from "@/lib/db";

const DEFAULT_USER_ID = "default-user-id";

export async function serverFetchAllData() {
  try {
    const user = await prisma.user.findUnique({
      where: { id: DEFAULT_USER_ID },
      include: {
        tasks: true,
      }
    });
    
    if (!user) return null;

    return {
      stats: {
        availableMinutes: user.availableMinutes,
        availablePoints: user.availablePoints,
        dailyMinutes: user.dailyMinutes,
        totalTasks: user.totalTasks,
        streak: user.streak,
        lastActiveDate: user.lastActiveDate,
      },
      tasks: user.tasks
    };
  } catch (error) {
    console.error("Failed to fetch initial sync data", error);
    return null;
  }
}
