// DashBoard.jsx
import { Link } from "react-router-dom";
import "./DashBoard.css";

export default function DashBoard() {
  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <h1 className="dashboard-title">QazTour</h1>
        <p className="dashboard-subtitle">
          Қазақстанның әсем жерлерін бірге тамашалайық 🌍
        </p>
        <div className="button-group">
          <Link to="/register" className="btn login-btn">
            Кіру
          </Link>
          <Link to="/login" className="btn register-btn">
            Тіркелу
          </Link>
        </div>
      </div>
    </div>
  );
}
