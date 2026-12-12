import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

function AddTask() {
  const { addTask } = useTasks();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    header: "",
    description: "",
    priority: "Medium",
    category: "Academic",
    dueDate: "2026-08-28T23:59",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(form);
    navigate("/tasks");
  };

  return (
    <div className="form-container">
      <h1>Add New Task</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="header"
          placeholder="Task Header"
          value={form.header}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Task Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <label>Priority</label>
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Academic</option>
          <option>Personal</option>
        </select>

        <label>Due Date</label>
        <input
          type="datetime-local"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
          required
        />

        <button type="submit">Create Task</button>
      </form>
    </div>
  );
}

export default AddTask;