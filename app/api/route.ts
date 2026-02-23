//List and Create tasks for a project

// app/api/tasks/route.ts
import { NextResponse } from "next/server";
import { db } from "@/app/lib/db";

/**
 * Task Service Layer Logic
 * Keeping this here (or importing it) keeps your route handlers clean.
 */
const TaskService = {
  getAllTasks: async () => {
    return await db.task.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        project: true, // Includes project data as per your Step 6
      },
    });
  },

  createTask: async (data: { title: string; projectId: string; status?: string }) => {
    return await db.$transaction(async (tx) => {
      // Step 9: Verify project exists
      const project = await tx.project.findUnique({
        where: { id: data.projectId },
      });

      if (!project) {
        throw new Error("Cannot create task: Parent project not found.");
      }

      // Schema Requirement: Tasks MUST have a creatorId
      const user = await tx.user.findFirst();
      if (!user) throw new Error("No user found. Please create an account first.");

      return await tx.task.create({
        data: {
          title: data.title,
          status: data.status || "OPEN",
          projectId: data.projectId,
          creatorId: user.id, // satisfying the relation in your schema
        },
      });
    });
  },
};

// --- Standard Next.js Route Handlers ---

export async function GET() {
  try {
    const tasks = await TaskService.getAllTasks();
    return NextResponse.json(tasks);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Simple validation
    if (!body.title || !body.projectId) {
      return NextResponse.json({ error: "Title and ProjectID are required" }, { status: 400 });
    }

    const newTask = await TaskService.createTask(body);
    return NextResponse.json(newTask, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
