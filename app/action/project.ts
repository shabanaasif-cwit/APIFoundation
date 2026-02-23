'use server'

import { revalidatePath } from 'next/cache';
import { db } from '@/app/lib/db';
 

export async function createProjectAction(title: string, description: string) {
  try {
    if (!title || title.trim() === "") return { success: false, error: "Required." };

    const user = await db.user.findFirst();
    if (!user) return { success: false, error: "No user found." };

    await db.project.create({
      data: { title: title.trim(), userId: user.id },
    });

    revalidatePath('/project');
    return { success: true };
  } catch (error) {
    return { success: false, error: "Database error." };
  }
}
// Added missing Delete Action
export async function deleteProject(id: string) {
  try {
    await db.project.delete({ where: { id } });
    revalidatePath('/project');
    return { success: true };
  } catch (error) {
    return { success: false };
  }
}

// Added missing Update Action
export async function updateProject(id: string, title: string, description?: string) {
  try {
    await db.project.update({
      where: { id },
      data: { title, description },
    });
    revalidatePath('/project');
    return { success: true };
  } catch (error) {
    return { success: false };
  }
}