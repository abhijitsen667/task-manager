import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

function CompletedTasks() {
  const { tasks } = useTasks();

  const completedTasks = tasks.filter(
    task => task.status === "Closed"
  );

  return (
    <div className="page">
      <h1>Completed Tasks</h1>

      {completedTasks.length === 0 ? (
        <p>No completed tasks yet.</p>
      ) : (
        <div className="task-list">
          {completedTasks.map(task => (
            <div className="task-card" key={task.id}>
              <h3>{task.header}</h3>
              <p>{task.description}</p>
              <p>Priority: {task.priority}</p>
              <p>Status: {task.status}</p>
              <Link to={`/tasks/${task.id}`}>View Details</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CompletedTasks;