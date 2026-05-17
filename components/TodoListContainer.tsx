"use client";

import { startTransition, useRef, useState } from "react";
import { createTodo, deleteTodo, setCompleted, updateTodo } from "@/app/actions";
import type { Todo, TodoDraft } from "@/lib/types";
import { useOptimisticList } from "@/lib/useOptimisticList";
import TodoDialog from "./TodoDialog";
import TodoList from "./TodoList";

type TodoListContainerProps = {
    todos: Todo[],
};

const TodoListContainer = ({ todos }: TodoListContainerProps) => {
    const { items, mutate, setItems } = useOptimisticList(todos);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [editing, setEditing] = useState<Todo | undefined>(undefined);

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

    const openCreate = () => {
        setEditing(undefined);
        dialogRef.current?.showModal();
    };

    const openEdit = (todo: Todo) => {
        setEditing(todo);
        dialogRef.current?.showModal();
    };

    const handleSubmit = (draft: TodoDraft) => {
        dialogRef.current?.close();
        if (editing) {
            const id = editing.id;
            mutate(
                (ts) => ts.map((t) => (t.id === id ? { ...t, ...draft } : t)),
                () => updateTodo(id, draft)
            );
        } else {
            startTransition(async () => {
                const created = await createTodo(draft);
                setItems((prev) => [...prev, created]);
            });
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold">Todo</h2>
            <button className="self-start" onClick={openCreate}>New</button>
            <TodoDialog
                ref={dialogRef}
                initial={editing}
                onSubmit={handleSubmit}
            />
            <TodoList
                todos={items}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onEdit={openEdit}
            />
        </div>
    );
};

export default TodoListContainer;
