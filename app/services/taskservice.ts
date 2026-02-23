// services/task-service.ts
import { db } from "../lib/db";

/**
 * Step 6 & 9: Task Service
 * Manages the lifecycle of tasks within the API Foundation.
 */
export const TaskService = {
  /**
   * Fetches a single task and joins its parent Project data (Step 6)
   */
  getTaskById: async (id: string) => {
    return await db.task.findUnique({
      where: { id },
      include: {
        project: true, // Performs the SQL JOIN to get project details
      },
    });
  },

  /**
   * Creates a task and ensures it's linked to a project (Step 9)
   * Uses a Transaction to prevent "orphan" tasks if a project check fails.
   */
  createTask: async (data: { title: string; projectId: string; status?: string }) => {
    return await db.$transaction(async (tx: any) => {
      // 1. Verify project exists
      const project = await tx.project.findUnique({
        where: { id: data.projectId },
      });

      if (!project) {
        throw new Error("Cannot create task: Parent project not found.");
      }

      // 2. Create the task
      return await tx.task.create({
        data: {
          title: data.title,
          status: data.status || "OPEN",
          projectId: data.projectId,
        },
      });
    });
  },

  /**
   * Bulk updates tasks (Useful for Step 8 Benchmarking performance)
   */
  updateTaskStatus: async (id: string, status: string) => {
    return await db.task.update({
      where: { id },
      data: { status },
    });
  },
};