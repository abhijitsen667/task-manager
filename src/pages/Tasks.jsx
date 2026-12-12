import { useState } from "react";
import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

function Tasks() {
  const { tasks, deleteTask, updateTask } = useTasks();
  const [filter, setFilter] = useState("All");
  const [category, setCategory] = useState("All");

  const filteredTasks = tasks.filter(task => {
    const statusMatch = filter === "All" || task.status === filter;
    const categoryMatch = category === "All" || task.category === category;
    return statusMatch && categoryMatch;
  });

  return (
    <div className="page">
      <h1>All Tasks</h1>

      <div className="filters">
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option>All</option>
          <option>Raised</option>
          <option>Pending</option>
          <option>Closed</option>
        </select>

        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option>All</option>
          <option>Academic</option>
          <option>Personal</option>
        </select>
      </div>

      {filteredTasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        <div className="task-list">
          {filteredTasks.map(task => (
            <div className="task-card" key={task.id}>
              <h3>{task.header}</h3>
              <p>{task.description}</p>
              <p>Priority: {task.priority}</p>
              <p>Category: {task.category}</p>
              <p>Status: {task.status}</p>

              <Link to={`/tasks/${task.id}`}>View Details</Link>

              {task.status !== "Closed" && (
                <button onClick={() => updateTask(task.id, { status: "Closed" })}>
                  Complete
                </button>
              )}

              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Tasks;