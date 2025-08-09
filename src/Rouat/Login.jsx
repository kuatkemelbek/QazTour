// pages/Login.jsx
import { useNavigate } from 'react-router-dom';

export default function Login({ setIsAuthenticated }) {
  const navigate = useNavigate();

  const handleLogin = () => {
    setIsAuthenticated(true);
    navigate('/dashboard');
  };

  return (
    <div>
      <h2>Кіру беті</h2>
      <button onClick={handleLogin}>QazTour жүйесіне кіру</button>
    </div>
  );
}
