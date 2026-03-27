//import React from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <div className="sidebar">
        <div>
          <h2 className="logo">🌿 AgroZen</h2>

          <button className="start-btn">+ Start New</button>

          <div className="old-work">
            <p className="title">OLD WORK</p>
            <p className="empty">Nothing here yet</p>
          </div>
        </div>

        <div className="bottom">
          <div className="user">
            <div className="avatar">D</div>
            <span>divyagudivada044</span>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main">

        {/* Top Bar */}
        <div className="topbar">
          <span className="tag">☁️ Sky: Sunny & Warm</span>
          <span className="tag green">📈 Prices: Good ↑</span>
        </div>

        {/* Content */}
        <div className="content">
          <h1>Welcome to AgroZen!</h1>
          <p>How can I help your plants today?</p>
        </div>

        {/* Chatbox */}
        <div className="chatbox">
          <input type="text" placeholder="Ask me anything..." />
          <button>🎤</button>
          <button>➤</button>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;