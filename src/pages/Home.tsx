import "./Home.css";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/raise-request");
  };

  return (
    <div className="home-container">
      <div className="overlay"></div>

      <div className="home-content">
        <img src={logo} alt="Rajasthan Police Logo" className="logo" />

        <h1>Cyber Crime Portal</h1>
        <h2>Rajasthan Police</h2>

        <p>Report cyber crimes safely and quickly</p>

        <button onClick={handleClick} className="raise-btn">
          Raise Request
        </button>
      </div>
    </div>
  );
};

export default Home;