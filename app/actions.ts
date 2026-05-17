"use server";

import { prisma } from "@/lib/prisma";
import type { TodoDraft } from "@/lib/types";

export async function createTodo(draft: TodoDraft) {
    return prisma.todo.create({ data: draft });
}

export async function setCompleted(id: number, completed: boolean) {
    await prisma.todo.update({ where: { id }, data: { completed } });
}

export async function deleteTodo(id: number) {
    await prisma.todo.delete({ where: { id } });
}
