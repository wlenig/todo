"use client";

import type { Todo } from "@/lib/types";

type TodoItemProps = {
    todo: Todo,
    onToggle: (id: number, completed: boolean) => void,
    onDelete: (id: number) => void,
    onEdit: (todo: Todo) => void,
};

const TodoItem = ({ todo, onToggle, onDelete, onEdit }: TodoItemProps) => (
    <li className="flex gap-2 items-start">
        <label className="flex h-lh items-center">
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={(e) => onToggle(todo.id, e.target.checked)}
                className="h-4 w-4"
            />
        </label>
        <div className="flex flex-col flex-1">
            <h3>
                {todo.title}
            </h3>
            {todo.description && (
                <p className="italic text-sm">{todo.description}</p>
            )}
        </div>
        <button onClick={() => onEdit(todo)}>Edit</button>
        <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
);

type TodoListProps = {
    todos: Todo[],
    onToggle: (id: number, completed: boolean) => void,
    onDelete: (id: number) => void,
    onEdit: (todo: Todo) => void,
};

const TodoList = ({ todos, onToggle, onDelete, onEdit }: TodoListProps) => (
    <ul className="flex flex-col gap-2">
        {todos.map((todo) => (
            <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
            />
        ))}
    </ul>
);

export default TodoList;
