"use server";

import { prisma } from "@/lib/db";
import { TaskDifficulty } from "@/store/useTaskStore";

// Fallback user for when authentication isn't implemented
const DEFAULT_USER_ID = "default-user-id";

async function ensureDefaultUser() {
  const user = await prisma.user.findUnique({ where: { id: DEFAULT_USER_ID } });
  if (!user) {
    await prisma.user.create({
      data: {
        id: DEFAULT_USER_ID,
        name: "Offline User"
      }
    });
  }
}

export async function serverAddTask(id: string, title: string, difficulty: TaskDifficulty, createdAt: number) {
  try {
    await ensureDefaultUser();
    await prisma.task.create({
      data: {
        id,
        userId: DEFAULT_USER_ID,
        title,
        difficulty,
        completed: false,
        createdAt: new Date(createdAt),
      }
    });
    return true;
  } catch (error) {
    console.error("Failed to add task to db", error);
    return false;
  }
}

export async function serverCompleteTask(id: string) {
  try {
    await prisma.task.update({
      where: { id },
      data: { completed: true }
    });
    return true;
  } catch (error) {
    console.error("Failed to complete task in db", error);
    return false;
  }
}

export async function serverDeleteTask(id: string) {
  try {
    await prisma.task.delete({
      where: { id }
    });
    return true;
  } catch (error) {
    console.error("Failed to delete task in db", error);
    return false;
  }
}

export async function serverFetchTasks() {
  try {
    await ensureDefaultUser();
    const tasks = await prisma.task.findMany({
      where: { userId: DEFAULT_USER_ID },
      orderBy: { createdAt: 'desc' }
    });
    return tasks;
  } catch (error) {
    console.error("Failed to fetch tasks", error);
    return [];
  }
}
