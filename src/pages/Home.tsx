import "./Home.css";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Home = () => {
  const navigate = useNavigate();

  const [showAdmin, setShowAdmin] = useState(false);
  const [password, setPassword] = useState("");

  const handleClick = () => {
    navigate("/raise-request");
  };

  const handleAdminLogin = () => {
    if (password === "12345") {
      navigate("/dashboard");
    } else {
      alert("Wrong Password");
    }
  };

  return (
    <div className="home-container">
      <div className="overlay"></div>

      <div className="home-content">
        <img src={logo} alt="Rajasthan Police Logo" className="logo" />

        <h1>Cyber Crime Portal</h1>
        <h2>Rajasthan Police</h2>

        <p>Report cyber crimes safely and quickly</p>

        {/* Raise Request Button */}
        <button onClick={handleClick} className="raise-btn">
          Raise Request
        </button>

        {/* Admin Button */}
        <button
          onClick={() => setShowAdmin(true)}
          className="admin-btn"
        >
          Admin Login
        </button>

        {/* Password Input */}
        {showAdmin && (
          <div className="admin-box">
            <input
              type="password"
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={handleAdminLogin}>
              Submit
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;