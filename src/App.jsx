import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");

  // Fetch Todos from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then((response) => response.json())
      .then((data) => setTodos(data));
  }, []);

  // Add Todo
  const addTodo = (e) => {
    e.preventDefault();

    if (input.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      title: input,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  // Delete Todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Search Filter
  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar />

      <div className="container">
        {/* Search */}
        <input
          type="text"
          placeholder="Search todos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Add Todo Form */}
        <TodoForm
          input={input}
          setInput={setInput}
          addTodo={addTodo}
        />

        {/* Todo List */}
        <TodoList 
          todos={filteredTodos}
          deleteTodo={deleteTodo}
        />
      </div>
    </div>
  );
}

export default App;