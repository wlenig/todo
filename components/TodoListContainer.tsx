"use client";

import { startTransition, useOptimistic, useRef, useState } from "react";
import { createTodo, deleteTodo, hideCompletedTodos, setCompleted, setHidden, updateTodo } from "@/app/actions";
import type { Todo, TodoDraft } from "@/lib/types";
import Collapsible from "./Collapsible";
import TodoDialog from "./TodoDialog";
import TodoList from "./TodoList";

type Updater = (todos: Todo[]) => Todo[];

type TodoListContainerProps = {
    todos: Todo[],
};

const TodoListContainer = ({ todos }: TodoListContainerProps) => {
    const [optimisticTodos, applyOptimistic] = useOptimistic<Todo[], Updater>(
        todos,
        (state, updater) => updater(state),
    );
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [editing, setEditing] = useState<Todo | undefined>(undefined);

    // Run optimistic update then server action in a transition
    const run = (updater: Updater, action: () => Promise<unknown>) => {
        startTransition(async () => {
            applyOptimistic(updater);
            await action();
        });
    };

    // Toggle completed status
    const handleToggle = (id: number, completed: boolean) => (
        run(
            (ts) => ts.map((t) => (t.id === id ? { ...t, completed } : t)),
            () => setCompleted(id, completed),
        )
    );

    // Set hidden status
    const handleSetHidden = (id: number, isHidden: boolean) => (
        run(
            (ts) => ts.map((t) => (t.id === id ? { ...t, isHidden } : t)),
            () => setHidden(id, isHidden),
        )
    )

    // Hide all completed todos
    const handleHideCompleted = () => {
        if (finished === 0) return;
        run(
            (ts) => ts.map((t) => (t.completed && !t.isHidden ? { ...t, isHidden: true } : t)),
            () => hideCompletedTodos(),
        );
    };

    // Delete a todo
    const handleDelete = (id: number) => {
        dialogRef.current?.close();
        run(
            (ts) => ts.filter((t) => t.id !== id),
            () => deleteTodo(id),
        );
    };

    // Open create dialog
    const openCreate = () => {
        setEditing(undefined);
        dialogRef.current?.showModal();
    };

    // Open edit dialog
    const openEdit = (todo: Todo) => {
        setEditing(todo);
        dialogRef.current?.showModal();
    };

    // Handle create or update submission
    const handleSubmit = (draft: TodoDraft) => {
        dialogRef.current?.close();
        if (editing) {
            const id = editing.id;
            run(
                (ts) => ts.map((t) => (t.id === id ? { ...t, ...draft } : t)),
                () => updateTodo(id, draft),
            );
        } else {
            // Use a negative timestamp as a temporary ID for the optimistic todo
            const optimisticTodo: Todo = {
                id: -Date.now(),
                title: draft.title,
                description: draft.description,
                completed: false,
                isHidden: false,
                isDeleted: false,
            };
            run(
                (ts) => [...ts, optimisticTodo],
                () => createTodo(draft),
            );
        }
    };

    const visible: Todo[] = [];
    const hidden: Todo[] = [];
    optimisticTodos.forEach((t) => (t.isHidden ? hidden : visible).push(t));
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
                    onEdit={openEdit}
                    onUnhide={(id) => handleSetHidden(id, false)}
                />
            </Collapsible>
        </div>
    );
};

export default TodoListContainer;
