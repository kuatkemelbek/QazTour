// pages/Home.jsx
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1>QazTour – Қазақстанның көрікті жерлері</h1>
      <ul>
        <li>🏞️ Алматы – тау мен табиғаттың үйлесімі</li>
        <li>🕌 Түркістан – тарихи-рухани орталық</li>
        <li>🌲 Бурабай – «Қазақстанның Швейцариясы»</li>
      </ul>
      <Link to="/login">Кіру</Link> | <Link to="/dashboard">Турлар бөлімі</Link>
    </div>
  );
}