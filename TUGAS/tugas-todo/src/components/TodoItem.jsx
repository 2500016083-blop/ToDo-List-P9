function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px 14px",
        marginBottom: "8px",
        backgroundColor: todo.completed ? "#f8fafc" : "#ffffff",
        border: `1.5px solid ${todo.completed ? "#AEE6ED" : "#DBB8FF"}`,
        borderRadius: "10px",
        transition: "all 0.2s ease",
      }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggleTodo(todo.id)}
        style={{
          width: "18px",
          height: "18px",
          accentColor: "#3939FF",
          cursor: "pointer",
        }}
      />

      <span
        style={{
          flex: 1,
          fontSize: "1rem",
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "#94a3b8" : "#1e293b",
          fontWeight: todo.completed ? "400" : "500",
        }}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onDeleteTodo(todo.id)}
        style={{
          backgroundColor: "#FF5B22",
          color: "white",
          border: "none",
          padding: "6px 12px",
          borderRadius: "6px",
          fontSize: "0.85rem",
          fontWeight: "600",
          cursor: "pointer",
        }}
      >
        Hapus
      </button>
    </li>
  );
}

export default TodoItem;
