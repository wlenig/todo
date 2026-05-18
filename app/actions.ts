"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { TodoDraft } from "@/lib/types";
import { parseTodoDraft } from "@/lib/validation";

export async function createTodo(input: TodoDraft) {
    const todo = await prisma.todo.create({ data: parseTodoDraft(input) });
    revalidatePath("/");
    return todo;
}

export async function setCompleted(id: number, completed: boolean) {
    await prisma.todo.update({ where: { id }, data: { completed } });
    revalidatePath("/");
}

export async function updateTodo(id: number, input: TodoDraft) {
    const todo = await prisma.todo.update({ where: { id }, data: parseTodoDraft(input) });
    revalidatePath("/");
    return todo;
}

export async function setHidden(id: number, isHidden: boolean) {
    await prisma.todo.update({ where: { id }, data: { isHidden } });
    revalidatePath("/");
}

export async function hideCompletedTodos() {
    await prisma.todo.updateMany({
        where: {
            completed: true,
            isHidden: false,
            isDeleted: false,
        },
        data: { isHidden: true },
    });
    revalidatePath("/");
}

export async function deleteTodo(id: number) {
    await prisma.todo.update({ where: { id }, data: { isDeleted: true } });
    revalidatePath("/");
}
