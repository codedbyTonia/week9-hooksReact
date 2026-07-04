import { useState } from 'react';

// Basic to-do list
// you type a task, click Add, and it shows up in the list
// each item has its own Delete button
function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  function handleInputChange(e) {
    setInputValue(e.target.value);
  }

  function handleAdd() {
    // don't add empty todos
    if (inputValue.trim() === '') {
      return;
    }
    setTodos([...todos, inputValue]);
    setInputValue(''); // clear the box after adding
  }

  function handleDelete(indexToDelete) {
    const newTodos = todos.filter((todo, index) => index !== indexToDelete);
    setTodos(newTodos);
  }

  return (
    <div className="box">
      <h2>To-Do List</h2>
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="Enter a task"
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => handleDelete(index)} style={{ marginLeft: '10px' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
