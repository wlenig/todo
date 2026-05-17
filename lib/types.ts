import type { TodoModel } from "./generated/prisma/models/Todo";

export type Todo = TodoModel;
export type TodoDraft = Pick<Todo, "title" | "description">;
