import React, { useState } from 'react';
import './App.css';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';
import AuthorLinks from './components/AuthorLinks';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a project', completed: false },
    { id: 3, text: 'Deploy to production', completed: false }
  ]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="app">
      <div className="container">
        <h1>✅ Todo App</h1>
        <AddTodo addTodo={addTodo} />
        <TodoList 
          todos={todos} 
          toggleTodo={toggleTodo} 
          deleteTodo={deleteTodo} 
        />
        <div className="stats">
          <p>Total: {todos.length} | Completed: {todos.filter(t => t.completed).length}</p>
        </div>
        <section className="app-features">
          <h2>Why this app works</h2>
          <ul>
            <li>✅ Done &gt; Not done</li>
            <li>📝 Write it. Do it. Done.</li>
            <li>🎯 Your goals, organized</li>
            <li>⚡ Productivity simplified</li>
            <li>💪 Small tasks, big results</li>
          </ul>
        </section>
        <AuthorLinks />
      </div>
    </div>
  );
}

export default App;
