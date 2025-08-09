import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import './App';

function NavBar() {
  return (
    <nav>
      <NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>My Profile</NavLink>
      <NavLink to="/projects" className={({ isActive }) => isActive ? 'active' : ''}>My Projects</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About Me</NavLink>
    </nav>
  );
}

function Profile() {
  const navigate = useNavigate();
  return (
    <div>
      <h2>My Profile</h2>
      <p><strong>Атыңыз:</strong> Жігер Кемелбек</p>
      <p><strong>Email:</strong> zhiger@email.com</p>
      <p><strong>Академия:</strong> NFactor Academy</p>
      <button onClick={() => navigate('/projects')}>Go to My Projects</button>
    </div>
  );
}

function Projects() {
  const navigate = useNavigate();
  return (
    <div>
      <h2>My Projects</h2>
      <ul>
        <li><strong>Weather App</strong> — ауа райын көрсетеді</li>
        <li><strong>ToDo List</strong> — тапсырмалар тізімі</li>
        <li><strong>Notes App</strong> — жазбалар қосымшасы</li>
      </ul>
      <button onClick={() => navigate('/about')}>Go to About Me</button>
    </div>
  );
}

function About() {
  const navigate = useNavigate();
  return (
    <div>
      <h2>About Me</h2>
      <p>Мен React үйреніп жүрген жас веб девелопермін. Мақсатым — мықты fullstack болу!</p>
      <button onClick={() => navigate('/profile')}>Go to My Profile</button>
    </div>
  );
}

function NotFound() {
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/about');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div>
      <h2>404 - Page Not Found</h2>
      <p>Қате сілтеме. 2 секундтан кейін About Me бетіне өтесіз...</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <NavBar />
        <Routes>
          <Route path="/" element={<Profile />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;