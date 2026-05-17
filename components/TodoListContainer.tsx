"use client";

import { useState } from "react";
import TodoList from "./TodoList";

const startingTodos = [
    {
        id: 0,
        title: "Do the dishes",
        details: "Use the new soap",
        completed: false,
    },
    {
        id: 1,
        title: "Wash the dog",
        completed: false,
    },
    {
        id: 2,
        title: "Do laundry",
        completed: false,
    },
    {
        id: 3,
        title: "Feed fish",
        completed: false,
    },
];

const TodoListContainer = () => {
    const [todos, setTodos] = useState<TodoItem[]>(startingTodos);

    const upsertTodo = (todo: TodoItem) => {
        const index = todos.findIndex((other) => other.id == todo.id);
        if (index == -1) {
            setTodos((todos) => [...todos, todo]);
            console.log("Pushing todo ", todo);
        } else {
            setTodos((todos) => {
                todos[index] = todo;
                return todos;
            })
            console.log("Updating todo ", index, todo);
        }
    };
    const deleteTodo = (id: number) => {
        setTodos((todos) => todos.filter((todo) => todo.id != id));
    };

    return (
        <TodoList 
            todos={todos.map((todo) => (
                {
                    ...todo,
                    delete: () => deleteTodo(todo.id),
                    updateStatus: (status) => upsertTodo({...todo, completed: status})
                }
            ))}
        />
    )
}

export default TodoListContainer;