import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, toggleTodo, editTodo, setFilter } from "./todoSlice";
import { useState } from "react";

export default function App() {
  const dispatch = useDispatch();
  const { todos, filter } = useSelector(state => state.todo);
  const [text, setText] = useState("");

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "inactive") return todo.completed;
    return true;
  });

  return (
    <div style={{ padding: 30, maxWidth: 500, margin: "auto" }}>
      <h2>Redux Toolkit Todo ✅</h2>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Todo yoz..."
      />
      <button onClick={() => {
        dispatch(addTodo(text));
        setText("");
      }}>Add</button>

      <div style={{ margin: "20px 0" }}>
        <button onClick={() => dispatch(setFilter("all"))}>All</button>
        <button onClick={() => dispatch(setFilter("active"))}>Active</button>
        <button onClick={() => dispatch(setFilter("inactive"))}>Inactive</button>
      </div>

      {filteredTodos.map(todo => (
        <div key={todo.id} style={{ marginBottom: 10 }}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => dispatch(toggleTodo(todo.id))}
          />

          <input
            defaultValue={todo.text}
            onBlur={(e) => dispatch(editTodo({ id: todo.id, text: e.target.value }))}
          />

          <button onClick={() => dispatch(deleteTodo(todo.id))}>❌</button>

          {todo.editedAt && (
            <div style={{ fontSize: 12 }}>Edited: {todo.editedAt}</div>
          )}
        </div>
      ))}
    </div>
  );
}