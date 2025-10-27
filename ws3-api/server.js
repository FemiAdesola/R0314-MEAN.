// Import required packages
const express = require("express");
const cors = require("cors");

// Create an Express application
const app = express();

const PORT = process.env.PORT || 4000; // Define the server port (use environment variable or default to 4000)

// Middleware setup
app.use(cors());  // Enables Cross-Origin Resource Sharing (allows frontend to call this API)
app.use(express.json());  // Parses incoming JSON request bodies

let todos = [{ id: 1, text: "Learn WS-3", done: false }]; // In-memory data store for todos


// --- ROUTES ---
app.get("/api/hello", (req, res) => res.json({ message: "Hello from Express API" })); // Simple test route to verify API connectivity

app.get("/api/todos", (req, res) => res.json(todos)); // Get all todos


// Add a new todo
app.post("/api/todos", (req, res) => {
  const id = todos.length ? Math.max(...todos.map(t => t.id)) + 1 : 1;  // Generate a new unique ID (incremental)
  const todo = { id, text: String(req.body.text || ""), done: false }; // Create a new todo object from the request body and ensure text is a string
  todos.push(todo); // Add new todo to the array
  res.status(201).json(todo); // Respond with 201 Created and return the new todo
});

app.listen(PORT, () => console.log("API on http://localhost:" + PORT)); // Start the server and log the URL