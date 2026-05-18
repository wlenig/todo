"use client";

import type { Todo } from "@/lib/types";

type TodoItemProps = {
    todo: Todo,
    onToggle?: (id: number, completed: boolean) => void,
    onHide?: (id: number) => void,
    onUnhide?: (id: number) => void,
    onEdit?: (todo: Todo) => void,
};

const TodoItem = ({ todo, onToggle, onHide, onUnhide, onEdit }: TodoItemProps) => (
    <li className="flex gap-2 items-start">
        {onToggle && (
            <label className="flex h-lh items-center">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={(e) => onToggle(todo.id, e.target.checked)}
                    className="h-4 w-4"
                />
            </label>
        )}
        <div className={`flex flex-col flex-1 ${todo.completed ? "text-gray-400" : ""}`}>
            <h3 className={todo.completed ? "line-through" : ""}>
                {todo.title}
            </h3>
            {todo.description && (
                <p className="italic text-sm">{todo.description}</p>
            )}
        </div>
        {onHide && <button onClick={() => onHide(todo.id)}>Hide</button>}
        {onUnhide && <button onClick={() => onUnhide(todo.id)}>Unhide</button>}
        {onEdit && <button onClick={() => onEdit(todo)}>Edit</button>}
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
                onToggle={onToggle}
                onHide={onHide}
                onUnhide={onUnhide}
                onEdit={onEdit}
            />
        ))}
    </ul>
);

export default TodoList;
