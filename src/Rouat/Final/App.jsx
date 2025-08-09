import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Login from './Login';
import Register from './Register.jsx';
import NotFound from './NotFound';
import ProtectedRoute from './ProtectedRoute.jsx';
import WeatherApp from './WeatherApp';
import CityPage from './CityPage'; // Қала беті
import { useState } from 'react';
import DashBoard from './DashBoard.jsx';
import Qala from './Qala.jsx';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashBoard />} />

        {/* Қорғалған Dashboard */}
        <Route 
          path="/ProctedRoute" 
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <DashBoard />
            </ProtectedRoute>
          } 
        />

        {/* Логин */}
        <Route 
          path="/login" 
          element={<Login setIsAuthenticated={setIsAuthenticated} setUser={setUser} />} 
        />
        
        {/* Тіркелу */}
        <Route 
          path="/register" 
          element={<Register setIsAuthenticated={setIsAuthenticated} setUser={setUser} />} 
        />

        {/* Dashboard */}
        <Route 
          path="/DashBoard" 
          element={<DashBoard setIsAuthenticated={setIsAuthenticated} />} 
        />

        {/* Home */}
        <Route path="/home" element={<Home user={user} />} />

        {/* Qala */}
        <Route path="/qala" element={<Qala />} />
      
        {/* Ауа райы */}
        <Route path="/weatherapp" element={<WeatherApp />} />

        {/* Қалалар */}
        <Route path="/city/:city" element={<CityPage />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
