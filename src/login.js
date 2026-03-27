import  { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const handleLogin = () => {
    // Simple validation (you can connect backend later)
    if (email.trim() === "") {
      alert("Please enter Email or Phone");
      return;
    }

    // 👉 Navigate to dashboard
    navigate("/dashboard");
  };

  return (
    <div className="container">
      <div className="card">
        <div className="logo">🌿</div>

        <h2>Welcome Back</h2>
        <p>Come help your plants.</p>

        <div className="input-box">
          <span className="icon">📧</span>
          <input
            type="text"
            placeholder="Email or Phone"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button className="btn" onClick={handleLogin}>
          Go In →
        </button>

        <p className="signup">
          New here? <a href="/joinus">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;