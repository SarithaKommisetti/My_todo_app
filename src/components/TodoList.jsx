function TodoList({ todos, deleteTodo }) {
  return (
    <div>
      {todos.length === 0 ? (
        <p>No Todos Found</p>
      ) : (
        todos.map((todo) => (
          <div key={todo.id} className="todo-container">
            <p className="todo-text">{todo.title}</p>

            <button
              className="delete-btn"
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default TodoList;