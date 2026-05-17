"use client";

export type TodoListItem = TodoItem & {
    delete: () => void,
    updateStatus: (status: boolean) => void,
}

type TodoListProps = {
    todos: TodoListItem[]
}

const TodoItem = (todo: TodoListItem) => (
    <li key={todo.title} className="flex gap-2">
        <div>
            <input type="checkbox" onChange={(e) => todo.updateStatus(e.target.checked)} />
            {/* <button onClick={todo.delete}>Delete</button> */}
        </div>
        <div className="flex flex-col">
            <h3>{todo.title}</h3>
            {todo.details && (
                <p className="italic text-sm">{todo.details}</p>
            )}
        </div>
    </li>
)

const TodoList = ({ todos }: TodoListProps) => (
    <div>
        <h2 className="text-lg font-bold">Todo</h2>
        <ul>
            {todos.map(TodoItem)}
        </ul>
    </div>
)

export default TodoList;