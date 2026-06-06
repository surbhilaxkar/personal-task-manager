const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const filePath = "./data/tasks.json";

// GET
app.get("/tasks", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(filePath, "utf8"));
  res.json(tasks);
});

// POST
app.post("/tasks", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const newTask = {
    id: Date.now(),
    title: req.body.title,
  };

  tasks.push(newTask);

  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));

  res.status(201).json(newTask);
});

// DELETE
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const tasks = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const updatedTasks = tasks.filter(task => task.id !== id);

  fs.writeFileSync(filePath, JSON.stringify(updatedTasks, null, 2));

  res.json({ message: "Deleted successfully" });
});
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const tasks = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const updatedTasks = tasks.map((task) =>
    task.id === id
      ? { ...task, title: req.body.title }
      : task
  );

  fs.writeFileSync(filePath, JSON.stringify(updatedTasks, null, 2));

  res.json({ message: "Task updated successfully" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});