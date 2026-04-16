"use server";

import { prisma } from "@/lib/db";

const DEFAULT_USER_ID = "default-user-id";

export async function serverUnlockReward(id: string, name: string, durationMins: number, costPts: number) {
  try {
    const user = await prisma.user.findUnique({ where: { id: DEFAULT_USER_ID } });
    if (!user) return false;
    
    // Create reward log
    await prisma.reward.create({
      data: {
        id,
        userId: DEFAULT_USER_ID,
        name,
        durationMins,
        costPts
      }
    });

    // Deduct points
    await prisma.user.update({
      where: { id: DEFAULT_USER_ID },
      data: {
        availablePoints: Math.max(0, user.availablePoints - costPts),
        availableMinutes: Math.max(0, user.availableMinutes - durationMins)
      }
    });
    
    return true;
  } catch (error) {
    console.error("Failed to process reward in db", error);
    return false;
  }
}
