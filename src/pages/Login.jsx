import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Task Manager Login</h2>
      <p>Basic demo login for your assignment.</p>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;