import { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === "") {
      setError("Tugas tidak boleh kosong!");
      return;
    }

    onAddTodo(text.trim());
    setText("");
    setError("");
  };

  return (
    <div style={{ marginBottom: "1.25rem" }}>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px" }}>
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError("");
          }}
          placeholder="Tulis tugas baru..."
          style={{
            flex: 1,
            padding: "10px 14px",
            border: `2px solid ${error ? "#FF5B22" : "#DBB8FF"}`,
            borderRadius: "8px",
            fontSize: "1rem",
            outline: "none",
            color: "#1a202c",
          }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#3939FF",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            fontSize: "1rem",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Tambah
        </button>
      </form>

      {/* Conditional rendering pesan error validasi */}
      {error && (
        <p
          style={{
            color: "#FF5B22",
            fontSize: "0.85rem",
            margin: "6px 0 0",
            fontWeight: "500",
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default TodoForm;
