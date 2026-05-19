function TodoForm({ input, setInput, addTodo }) {
  return (
    <form onSubmit={addTodo}>
      <input
        type="text"
        placeholder="Enter task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default TodoForm;