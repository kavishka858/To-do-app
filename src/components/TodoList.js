export default function TodoList({ todos, toggleTodo, deleteTodo }) {
  if (!todos.length) {
    return <p className="empty">No todos yet. Add one above.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
          <span className="todo-text" onClick={() => toggleTodo(todo.id)}>
            {todo.text}
          </span>
          <button className="delete-button" onClick={() => deleteTodo(todo.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
