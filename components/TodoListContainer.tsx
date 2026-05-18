"use client";

import { startTransition, useRef, useState } from "react";
import { createTodo, deleteTodo, setCompleted, setHidden, updateTodo } from "@/app/actions";
import type { Todo, TodoDraft } from "@/lib/types";
import { useOptimisticList } from "@/lib/useOptimisticList";
import Collapsible from "./Collapsible";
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

    const handleSetHidden = (id: number, isHidden: boolean) =>
        mutate(
            (ts) => ts.map((t) => (t.id === id ? { ...t, isHidden } : t)),
            () => setHidden(id, isHidden)
        );

    const handleHideCompleted = () => {
        const ids = items.filter((t) => t.completed && !t.isHidden).map((t) => t.id);
        if (ids.length === 0) return;
        mutate(
            (ts) => ts.map((t) => (ids.includes(t.id) ? { ...t, isHidden: true } : t)),
            () => Promise.all(ids.map((id) => setHidden(id, true)))
        );
    };

    const handleDelete = (id: number) => {
        dialogRef.current?.close();
        mutate(
            (ts) => ts.filter((t) => t.id !== id),
            () => deleteTodo(id)
        );
    };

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

    const visible: Todo[] = [];
    const hidden: Todo[] = [];
    items.forEach((t) => (t.isHidden ? hidden : visible).push(t));
    const finished = visible.filter((t) => t.completed).length;

    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between">
                <h2 className="text-lg">
                    <span className="font-bold">Todo</span>
                    <span className="text-gray-500"> ({finished}/{visible.length})</span>
                </h2>
                <button onClick={handleHideCompleted} disabled={finished === 0}>
                    Hide completed
                </button>
            </div>
            <TodoDialog
                ref={dialogRef}
                initial={editing}
                onSubmit={handleSubmit}
                onDelete={editing ? () => handleDelete(editing.id) : undefined}
            />
            <TodoList
                todos={visible}
                onToggle={handleToggle}
                onHide={(id) => handleSetHidden(id, true)}
                onEdit={openEdit}
            />
            <button className="self-start" onClick={openCreate}>New</button>
            <Collapsible title="Hidden">
                <TodoList
                    todos={hidden}
                    onUnhide={(id) => handleSetHidden(id, false)}
                />
            </Collapsible>
        </div>
    );
};

export default TodoListContainer;
