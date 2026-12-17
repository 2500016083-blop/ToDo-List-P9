import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("semua");

  // Tambah tugas baru
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  // Tandai selesai / belum selesai
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  // Hapus tugas
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Hitung jumlah tugas
  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  // Filter daftar tugas (Semua / Aktif / Selesai)
  const filteredTodos = todos.filter((todo) => {
    if (filter === "aktif") return !todo.completed;
    if (filter === "selesai") return todo.completed;
    return true;
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#AEE6ED",
        padding: "2.5rem 1rem",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "520px",
          margin: "0 auto",
          backgroundColor: "white",
          padding: "2rem",
          borderRadius: "16px",
          boxShadow: "0 8px 24px rgba(57, 57, 255, 0.12)",
          borderTop: "8px solid #3939FF",
        }}
      >
        <h1
          style={{
            margin: "0 0 0.25rem",
            color: "#3939FF",
            fontSize: "1.8rem",
            textAlign: "center",
          }}
        >
          To-Do List
        </h1>
        <p
          style={{
            margin: "0 0 1.5rem",
            text: "bold",
            textAlign: "center",
            color: "#64748b",
            fontSize: "0.9rem",
          }}
        >
          Catat dan selesaikan target harianmu dengan sempurna!
        </p>

        {/* Form Input */}
        <TodoForm onAddTodo={addTodo} />

        {/* Statistik Total & Selesai */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
            marginBottom: "1rem",
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: "#DBB8FF",
              color: "#1e293b",
              padding: "8px 12px",
              borderRadius: "8px",
              fontSize: "0.9rem",
              fontWeight: "600",
              textAlign: "center",
            }}
          >
            Total Tugas: {totalCount}
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: "#F2BB05",
              color: "#1e293b",
              padding: "8px 12px",
              borderRadius: "8px",
              fontSize: "0.9rem",
              fontWeight: "600",
              textAlign: "center",
            }}
          >
            Selesai: {completedCount}
          </div>
        </div>

        {/* Filter (Bonus: Semua / Aktif / Selesai) */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "1.25rem" }}>
          {["semua", "aktif", "selesai"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "8px",
                border: filter === status ? "none" : "1.5px solid #DBB8FF",
                backgroundColor: filter === status ? "#3939FF" : "white",
                color: filter === status ? "white" : "#3939FF",
                fontWeight: "600",
                fontSize: "0.85rem",
                textTransform: "capitalize",
                cursor: "pointer",
              }}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Daftar Tugas */}
        <TodoList
          todos={filteredTodos}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
        />
      </div>
    </div>
  );
}

export default App;
