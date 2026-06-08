import { useState } from "react";

function TodoForm({ text, setText, addTodo }) {
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && text.trim() !== "") {
      addTodo();
    }
  };

  return (
    <div className="todo__actions">
      <input
        className="todo__input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="New task title"
      />

      <button
        className={`todo__button ${text.trim() ? "todo__button--active" : ""}`}
        onClick={addTodo}
      >
        Add
      </button>
    </div>
  );
}

export default TodoForm;
