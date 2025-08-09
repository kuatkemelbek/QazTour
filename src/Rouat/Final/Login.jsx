// pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login({ setIsAuthenticated, setUser }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!/^[А-Яа-яA-Za-z\s]+$/.test(name)) {
      newErrors.name = "Аты тек әріптерден тұруы керек";
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Жарамды email енгізіңіз";
    }
    if (!/^\+?\d{10,15}$/.test(phone)) {
      newErrors.phone = "Жарамды телефон нөмірін енгізіңіз";
    }
    if (
      !/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password)
    ) {
      newErrors.password =
        "Пароль кемінде 8 символ, 1 үлкен әріп, 1 сан, 1 арнайы символ болу керек";
    }
    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Қайталанған пароль сәйкес емес";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = () => {
    if (validate()) {
      const newUser = { name, email, phone, password };
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('isAuthenticated', 'true');

      setUser(newUser);
      setIsAuthenticated(true);

      navigate('/home');
    }
  };

  return (
    <div className='box'>
      <div className='box2'>
        <h2>Тіркелу беті</h2>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Атың" />
        {errors.name && <div style={{ color: 'red', fontSize: 'small' }}>{errors.name}</div>}

        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        {errors.email && <div style={{ color: 'red', fontSize: 'small' }}>{errors.email}</div>}

        <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Телефон нөмірі" />
        {errors.phone && <div style={{ color: 'red', fontSize: 'small' }}>{errors.phone}</div>}

        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Пароль" />
        {errors.password && <div style={{ color: 'red', fontSize: 'small' }}>{errors.password}</div>}

        <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Парольды қайта жаз" />
        {errors.confirmPassword && <div style={{ color: 'red', fontSize: 'small' }}>{errors.confirmPassword}</div>}

        <button type="button" onClick={handleRegister}>Тіркелу</button>
      </div>
    </div>
  );
}
