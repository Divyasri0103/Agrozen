import { Link } from "react-router-dom";
import "./JoinUs.css";

const JoinUs = () => {
  return (
    <div className="container">
      <div className="card">
        <div className="logo">🌿</div>

        <h2>Join Us</h2>
        <p>Keep your plants safe today.</p>

        <input type="text" placeholder="Your Name" className="input" />
        <input type="text" placeholder="Email or Phone" className="input" />

        <button className="btn">
          Start Now <span>→</span>
        </button>

        <p className="signin">
          Already here? <Link to="/">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default JoinUs;