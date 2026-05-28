const express = require('express');
const app = express();
const PORT = 5000;

// Middleware: This allows our backend to read JSON data sent in request bodies
app.use(express.json());

// Our temporary database (Array of task objects)
let tasks = [
    { id: 1, title: "Setup Git Bash workspace", completed: true },
    { id: 2, title: "Build Express backend base", completed: false }
];

// Route 1: Base Welcome Route
app.get('/', (req, res) => {
    res.send("Welcome to the Task Tracker API!");
});

// Route 2: GET all tasks
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// Route 3: POST a new task
app.post('/api/tasks', (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ error: "Task title is required!" });
    }

    const newTask = {
        id: tasks.length + 1,
        title: title,
        completed: false
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// Start the server listening on Port 5000
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});