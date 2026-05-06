const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

let tasks = [];
let id = 1;

app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "Task required" });

    const newTask = { id: id++, text, completed: false };
    tasks.push(newTask);

    res.status(201).json(newTask);
});

app.put("/api/tasks/:id", (req, res) => {
    const task = tasks.find(t => t.id == req.params.id);
    if (!task) return res.status(404).json({ error: "Not found" });

    task.completed = !task.completed;
    res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
    tasks = tasks.filter(t => t.id != req.params.id);
    res.json({ message: "Deleted" });
});

app.listen(PORT, () => {
    console.log("Server running on port 5000");
});