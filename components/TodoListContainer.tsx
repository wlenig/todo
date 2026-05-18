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

    const handleToggle = (id: number, completed: boolean) => {
        startTransition(async () => {
            applyOptimistic((ts) => ts.map((t) => (t.id === id ? { ...t, completed } : t)));
            await setCompleted(id, completed);
        });
    };

    const handleSetHidden = (id: number, isHidden: boolean) => {
        startTransition(async () => {
            applyOptimistic((ts) => ts.map((t) => (t.id === id ? { ...t, isHidden } : t)));
            await setHidden(id, isHidden);
        });
    };

    const handleHideCompleted = () => {
        if (finished === 0) return;
        startTransition(async () => {
            applyOptimistic((ts) => ts.map((t) => (t.completed && !t.isHidden ? { ...t, isHidden: true } : t)));
            await hideCompletedTodos();
        });
    };

    const handleDelete = (id: number) => {
        dialogRef.current?.close();
        startTransition(async () => {
            applyOptimistic((ts) => ts.filter((t) => t.id !== id));
            await deleteTodo(id);
        });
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
            startTransition(async () => {
                applyOptimistic((ts) => ts.map((t) => (t.id === id ? { ...t, ...draft } : t)));
                await updateTodo(id, draft);
            });
        } else {
            const optimisticTodo: Todo = {
                id: -Date.now(),
                title: draft.title,
                description: draft.description,
                completed: false,
                isHidden: false,
                isDeleted: false,
            };
            startTransition(async () => {
                applyOptimistic((ts) => [...ts, optimisticTodo]);
                await createTodo(draft);
            });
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
