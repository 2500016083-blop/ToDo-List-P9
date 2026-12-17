import TodoItem from "./TodoItem";

function TodoList({ todos, onToggleTodo, onDeleteTodo }) {
  if (todos.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "2rem 1rem",
          backgroundColor: "#AEE6ED",
          borderRadius: "10px",
          color: "#1e293b",
          fontWeight: "500",
        }}
      >
        Belum ada tugas
      </div>
    );
  }

  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
