"use server";

import { prisma } from "@/lib/prisma";
import type { TodoDraft } from "@/lib/types";
import { parseTodoDraft } from "@/lib/validation";

export async function createTodo(input: TodoDraft) {
    return prisma.todo.create({ data: parseTodoDraft(input) });
}

export async function setCompleted(id: number, completed: boolean) {
    await prisma.todo.update({ where: { id }, data: { completed } });
}

export async function updateTodo(id: number, input: TodoDraft) {
    return prisma.todo.update({ where: { id }, data: parseTodoDraft(input) });
}

export async function setHidden(id: number, isHidden: boolean) {
    await prisma.todo.update({ where: { id }, data: { isHidden } });
}

export async function deleteTodo(id: number) {
    await prisma.todo.update({ where: { id }, data: { isDeleted: true } });
}
