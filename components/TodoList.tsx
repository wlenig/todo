"use client";

import type { Todo } from "@/lib/types";

type TodoItemProps = {
    todo: Todo,
    completed?: boolean,
    onToggle?: (id: number, completed: boolean) => void,
    onHide?: (id: number) => void,
    onUnhide?: (id: number) => void,
    onEdit?: (todo: Todo) => void,
};

const TodoItem = ({ todo, completed, onToggle, onHide, onUnhide, onEdit }: TodoItemProps) => (
    <li className="flex gap-2 items-start">
        {onToggle && (
            <label className="flex h-lh items-center">
                <input
                    type="checkbox"
                    checked={!!completed}
                    onChange={(e) => onToggle(todo.id, e.target.checked)}
                    className="h-4 w-4"
                />
            </label>
        )}
        <div className={`flex flex-col flex-1 ${completed ? "text-gray-400" : ""}`}>
            <h3 className={completed ? "line-through" : ""}>
                {todo.title}
            </h3>
            {todo.description && (
                <p className="italic text-sm">{todo.description}</p>
            )}
        </div>
        {onEdit && <button onClick={() => onEdit(todo)}>Edit</button>}
        {onHide && <button onClick={() => onHide(todo.id)}>Hide</button>}
        {onUnhide && <button onClick={() => onUnhide(todo.id)}>Unhide</button>}
    </li>
);

type TodoListProps = {
    todos: Todo[],
    onToggle?: (id: number, completed: boolean) => void,
    onHide?: (id: number) => void,
    onUnhide?: (id: number) => void,
    onEdit?: (todo: Todo) => void,
};

const TodoList = ({ todos, onToggle, onHide, onUnhide, onEdit }: TodoListProps) => (
    <ul className="flex flex-col gap-2">
        {todos.map((todo) => (
            <TodoItem
                key={todo.id}
                todo={todo}
                completed={todo.completed}
                onToggle={onToggle}
                onHide={todo.completed ? onHide : undefined}
                onUnhide={onUnhide}
                onEdit={todo.completed ? undefined : onEdit}
            />
        ))}
    </ul>
);

export default TodoList;
