import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

function Dashboard() {
  const { tasks } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "Closed").length;
  const pending = tasks.filter(t => t.status !== "Closed").length;
  const raised = tasks.filter(t => t.status === "Raised").length;

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p>Welcome to your Task Manager!</p>

      <div className="stats">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <h2>{total}</h2>
        </div>

        <div className="stat-card">
          <h3>Raised Tasks</h3>
          <h2>{raised}</h2>
        </div>

        <div className="stat-card">
          <h3>Pending Tasks</h3>
          <h2>{pending}</h2>
        </div>

        <div className="stat-card">
          <h3>Completed Tasks</h3>
          <h2>{completed}</h2>
        </div>
      </div>

      <Link to="/add-task" className="add-btn">
        + Add New Task
      </Link>
    </div>
  );
}

export default Dashboard;