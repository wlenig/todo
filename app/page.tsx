import TodoListContainer from "@/components/TodoListContainer";

export default function Home() {
  return (
    <main className="flex flex-col">
      <div className="container mx-auto p-4">
        <TodoListContainer />
      </div>
    </main>
  );
}
