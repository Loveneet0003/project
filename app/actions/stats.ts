"use server";

import { prisma } from "@/lib/db";

const DEFAULT_USER_ID = "default-user-id";

export async function serverUpdateStats(mins: number, tasksComplete: number, newDate: string, streak: number) {
  try {
    await prisma.user.upsert({
      where: { id: DEFAULT_USER_ID },
      update: {
        dailyMinutes: { increment: mins },
        totalTasks: { increment: tasksComplete },
        streak: streak,
        lastActiveDate: newDate,
      },
      create: {
        id: DEFAULT_USER_ID,
        name: "Offline User",
        dailyMinutes: mins,
        totalTasks: tasksComplete,
        streak: streak,
        lastActiveDate: newDate,
      }
    });
    return true;
  } catch (error) {
    console.error("Failed to update stats in db", error);
    return false;
  }
}
