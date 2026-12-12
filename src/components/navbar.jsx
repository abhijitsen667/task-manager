import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Task Manager</h2>

      <div className="nav-links">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/tasks">Tasks</NavLink>
        <NavLink to="/add-task">Add Task</NavLink>
        <NavLink to="/completed">Completed</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;