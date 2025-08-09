// pages/Register.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register({ setIsAuthenticated, setUser }) {
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      setError("Алдымен тіркелу қажет!");
      return;
    }

    if (storedUser.name === nickname && storedUser.password === password) {
      localStorage.setItem("isAuthenticated", "true");
      setUser(storedUser);
      setIsAuthenticated(true);
      navigate("/home");
    } else {
      setError("Никнейм немесе құпия сөз қате!");
    }
  };

  return (
    <div className="form-container">
      <h2>Кіру</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Никнейм"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Құпия сөз"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit">Кіру</button>
      </form>
    </div>
  );
}
