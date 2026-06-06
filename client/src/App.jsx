import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  // STATES
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);

  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  // GET TASKS
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/tasks");
      setTasks(res.data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ADD TASK
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Task cannot be empty");
      return;
    }

    try {
      await axios.post("http://localhost:5000/tasks", {
        title,
      });

      setTitle("");
      fetchTasks();
    } catch (error) {
      console.error("Add error:", error);
    }
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  // START EDIT
  const startEdit = (task) => {
    setIsEditing(true);
    setEditId(task.id);
    setTitle(task.title);
  };

  // UPDATE TASK (FIXED)
  const updateTask = (e) => {
  e.preventDefault();
  alert("UPDATE CLICKED");
};

  return (
    <div style={{ padding: "20px" }}>
      <h1>Personal Task Manager</h1>

      {/* FORM */}
      <form onSubmit={isEditing ? updateTask : handleSubmit}>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button type="submit">
          {isEditing ? "Update Task" : "Add Task"}
        </button>
      </form>

      {/* TASK LIST */}
      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks available</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px",
              border: "1px solid gray",
              marginTop: "10px",
            }}
          >
            <span>{task.title}</span>

            <div>
              <button onClick={() => startEdit(task)}>
                Edit
              </button>

              <button onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default App;