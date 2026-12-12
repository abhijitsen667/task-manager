import { useParams, useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, updateTask, deleteTask } = useTasks();

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return (
      <div className="page">
        <h2>Task not found</h2>
        <button onClick={() => navigate("/tasks")}>Back to Tasks</button>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Task Details</h1>

      <div className="task-card">
        <h2>{task.header}</h2>
        <p>Description: {task.description}</p>
        <p>Priority: {task.priority}</p>
        <p>Category: {task.category}</p>
        <p>Raised At: {task.raisedAt}</p>
        <p>Due Date: {task.dueDate}</p>
        <p>Status: {task.status}</p>

        <label>Update Status</label>
        <select
          value={task.status}
          onChange={e => updateTask(task.id, { status: e.target.value })}
        >
          <option>Raised</option>
          <option>Pending</option>
          <option>Closed</option>
        </select>

        <button onClick={() => {
          deleteTask(task.id);
          navigate("/tasks");
        }}>
          Delete Task
        </button>
      </div>
    </div>
  );
}

export default TaskDetails;