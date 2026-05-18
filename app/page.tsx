import TodoListContainer from "@/components/TodoListContainer";
import { prisma } from "@/lib/prisma";


export default async function Home() {
  const todos = await prisma.todo.findMany({
    where: { isDeleted: false },
    orderBy: { id: "asc" },
  });
  
  return (
    <main className="flex flex-col">
      <div className="container mx-auto p-4">
        <TodoListContainer todos={todos} />
      </div>
    </main>
  );
}

export const dynamic = "force-dynamic";