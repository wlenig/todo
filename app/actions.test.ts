import { beforeEach, describe, expect, it, vi } from "vitest";
import {
    createTodo,
    deleteTodo,
    hideCompletedTodos,
    setCompleted,
    setHidden,
    updateTodo,
} from "./actions";

const todo = vi.hoisted(() => ({
    create: vi.fn(),
    update: vi.fn(),
    updateMany: vi.fn(),
}));

const revalidatePath = vi.hoisted(() => vi.fn());

vi.mock("@/lib/prisma", () => ({
    prisma: { todo },
}));

vi.mock("next/cache", () => ({
    revalidatePath,
}));

const savedTodo = {
    id: 1,
    title: "Buy milk",
    description: null,
    completed: false,
    isHidden: false,
    isDeleted: false,
};

describe("todo actions", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("creates a todo from valid input", async () => {
        todo.create.mockResolvedValue(savedTodo);

        await expect(createTodo({ title: "  Buy milk  ", description: "   " }))
            .resolves.toEqual(savedTodo);

        expect(todo.create).toHaveBeenCalledWith({
            data: {
                title: "Buy milk",
                description: null,
            },
        });
        expect(revalidatePath).toHaveBeenCalledWith("/");
    });

    it("does not create a todo from invalid input", async () => {
        await expect(createTodo({ title: "   ", description: null }))
            .rejects.toThrow("Invalid todo");

        expect(todo.create).not.toHaveBeenCalled();
        expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("sets completion state", async () => {
        todo.update.mockResolvedValue({ ...savedTodo, completed: true });

        await setCompleted(1, true);

        expect(todo.update).toHaveBeenCalledWith({
            where: { id: 1 },
            data: { completed: true },
        });
        expect(revalidatePath).toHaveBeenCalledWith("/");
    });

    it("updates todo content from valid input", async () => {
        const updatedTodo = {
            ...savedTodo,
            title: "Buy oat milk",
            description: "Unsweetened",
        };
        todo.update.mockResolvedValue(updatedTodo);

        await expect(updateTodo(1, {
            title: "  Buy oat milk  ",
            description: "  Unsweetened  ",
        })).resolves.toEqual(updatedTodo);

        expect(todo.update).toHaveBeenCalledWith({
            where: { id: 1 },
            data: {
                title: "Buy oat milk",
                description: "Unsweetened",
            },
        });
        expect(revalidatePath).toHaveBeenCalledWith("/");
    });

    it("does not update todo content from invalid input", async () => {
        await expect(updateTodo(1, { title: "", description: "Ignored" }))
            .rejects.toThrow("Invalid todo");

        expect(todo.update).not.toHaveBeenCalled();
        expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("sets hidden state", async () => {
        todo.update.mockResolvedValue({ ...savedTodo, isHidden: true });

        await setHidden(1, true);

        expect(todo.update).toHaveBeenCalledWith({
            where: { id: 1 },
            data: { isHidden: true },
        });
        expect(revalidatePath).toHaveBeenCalledWith("/");
    });

    it("hides completed todos that are visible and not deleted", async () => {
        todo.updateMany.mockResolvedValue({ count: 2 });

        await hideCompletedTodos();

        expect(todo.updateMany).toHaveBeenCalledWith({
            where: {
                completed: true,
                isHidden: false,
                isDeleted: false,
            },
            data: { isHidden: true },
        });
        expect(revalidatePath).toHaveBeenCalledWith("/");
    });

    it("soft-deletes a todo", async () => {
        todo.update.mockResolvedValue({ ...savedTodo, isDeleted: true });

        await deleteTodo(1);

        expect(todo.update).toHaveBeenCalledWith({
            where: { id: 1 },
            data: { isDeleted: true },
        });
        expect(revalidatePath).toHaveBeenCalledWith("/");
    });
});
