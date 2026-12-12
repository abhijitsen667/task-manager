import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Task Manager</h2>

      <Link to="/">Dashboard</Link>{" "}
      <Link to="/tasks">Tasks</Link>{" "}
      <Link to="/add-task">Add Task</Link>{" "}
      <Link to="/completed">Completed</Link>{" "}
      <Link to="/login">Login</Link>
    </nav>
  );
}

export default Navbar;