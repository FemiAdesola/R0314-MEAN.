// Import React hooks and axios for API requests
import { useEffect, useState } from "react";
import axios from "axios";

// Get the API base URL from environment variables
const API = import.meta.env.VITE_API_URL;

export default function App() {
  // State variables
  const [hello, setHello] = useState("");   // Stores message from /api/hello
  const [todos, setTodos] = useState([]);   // Stores list of todos
  const [text, setText] = useState("");     // Stores current input value for new todo

  // Fetch initial data from the backend API when the component mounts
  useEffect(() => {
    // Get a greeting message from the API
    axios.get(`${API}/api/hello`).then(r => setHello(r.data.message));

    // Get the list of todos from the API
    axios.get(`${API}/api/todos`).then(r => setTodos(r.data));
  }, []); // Empty dependency array ensures this runs only once on mount

  // Function to handle adding a new todo
  async function addTodo(e) {
    e.preventDefault(); // Prevent form from refreshing the page

    // Ignore if the input is empty or only whitespace
    if (!text.trim()) return;

    // Send POST request to add new todo to the server
    const { data } = await axios.post(`${API}/api/todos`, { text });

    // Update state with the new todo (append it to the existing list)
    setTodos(prev => [...prev, data]);

    // Clear the input field
    setText("");
  }

  // Component UI
  return (
    <div style={{ fontFamily: "system-ui", padding: 16 }}>
      <h1>WS-3 React and Axios</h1>

      {/* Display the message fetched from /api/hello */}
      <p><strong>API says:</strong> {hello || "loading..."}</p>

      <h2>Todos</h2>
      {/* Render list of todos */}
      <ul>{todos.map(t => <li key={t.id}>{t.text}</li>)}</ul>

      {/* Form for adding a new todo */}
      <form onSubmit={addTodo} style={{ marginTop: 12 }}>
        <input
          value={text}
          onChange={e => setText(e.target.value)} // Update text state on input
          placeholder="New todo"
        />
        <button type="submit" style={{ marginLeft: 8 }}>Add</button>
      </form>
    </div>
  );
}
