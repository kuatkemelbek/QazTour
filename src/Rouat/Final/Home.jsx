import { Link } from 'react-router-dom';
import './App.css'

export default function Home() {
  return (
    <div>
      <div className='link'>
        <p className='logo'>QazTour</p>
        <div className='zhkk'>
          <Link to="/qala">турға бронь жасау</Link> | 
          <Link to="/weatherapp">Ауарайын бақылау</Link>
        </div>
      </div>

      <div className="div10">
        <div className="div left-content">
          <h1>QazTour – Қазақстанның көрікті жерлері</h1>
          <ul>
            <li><Link to="/city/almaty">🏞 Алматы – тау мен табиғаттың үйлесімі</Link></li>
            <li><Link to="/city/turkistan">🕌 Түркістан – тарихи-рухани орталық</Link></li>
            <li><Link to="/city/burabay">🌲 Бурабай – «Қазақстанның Швейцариясы»</Link></li>
          </ul>
        </div>

        <div className="right-content">
          <img 
            src="https://static.life.ru/posts/2017/12/1074088/1bd5d147cd18076ec7a79a130a4835ec.jpg" 
            alt="Қазақстанның көрікті жері" 
          />
        </div>
      </div>

      <footer className="footer">
        <p>© 2025 QazTour. Барлық құқықтар қорғалған.</p>
        <img src="https://i.pinimg.com/originals/de/1c/91/de1c91788be0d791135736995109272a.png" alt="QazTour логотипі" className="footer-logo" />
        <img src="https://www.brabantia.com.tr/Data/EditorFiles/site-alt-kisim/Instagram-Logo.png" alt="" className='Footer-logo2'/>
      </footer>
    </div>
  );
}
