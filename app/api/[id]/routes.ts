import { NextResponse } from "next/server";
import { TaskService } from "@/app/services/taskservice";
import { db } from "@/app/lib/db"; // Required for Delete

// GET: GET /api/tasks/[id]
export async function GET(req: Request, { params }: { params: { id: string } }) {
  const task = await TaskService.getTaskById(params.id); //
  if (!task) return NextResponse.json({ error: "Task not found" }, { status: 404 });
  return NextResponse.json(task);
}

// UPDATE: PATCH /api/tasks/[id]
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const updated = await TaskService.updateTaskStatus(params.id, body.status); //
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Update failed" }, { status: 400 });
  }
}

// DELETE: DELETE /api/tasks/[id]
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    await db.task.delete({ where: { id: params.id } });
    return NextResponse.json({ message: "Deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Delete failed" }, { status: 400 });
  }
}