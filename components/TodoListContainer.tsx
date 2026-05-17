"use client";

import { startTransition } from "react";
import { createTodo, deleteTodo, setCompleted } from "@/app/actions";
import type { Todo, TodoDraft } from "@/lib/types";
import { useOptimisticList } from "@/lib/useOptimisticList";
import TodoList from "./TodoList";

type TodoListContainerProps = {
    todos: Todo[],
};

const TodoListContainer = ({ todos }: TodoListContainerProps) => {
    const { items, mutate, setItems } = useOptimisticList(todos);

    const handleToggle = (id: number, completed: boolean) =>
        mutate(
            (ts) => ts.map((t) => (t.id === id ? { ...t, completed } : t)),
            () => setCompleted(id, completed)
        );

    const handleDelete = (id: number) =>
        mutate(
            (ts) => ts.filter((t) => t.id !== id),
            () => deleteTodo(id)
        );

    const handleCreate = (draft: TodoDraft) =>
        startTransition(async () => {
            const created = await createTodo(draft);
            setItems((prev) => [...prev, created]);
        });

    return (
        <div className="flex flex-col gap-4">
            {/* <NewTodoDialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                onSubmit={handleCreate}
            /> */}
            <TodoList
                todos={items}
                onToggle={handleToggle}
                onDelete={handleDelete}
            />
        </div>
    );
};

export default TodoListContainer;
