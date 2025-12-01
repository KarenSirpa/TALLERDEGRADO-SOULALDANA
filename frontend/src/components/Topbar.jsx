import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../styles/topbarNew.css';

const Topbar = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('es-ES', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <header className="topbar">
      <div className="topbar-start">
        <button className="menu-toggle" onClick={onMenuClick}>
          <i className="fas fa-bars"></i>
        </button>
        <div className="app-title">
          <h1>Soul Aldana</h1>
          <span className="subtitle">Sistema de Gestión de Modelos</span>
        </div>
      </div>
      
      <div className="topbar-center">
        <div className="datetime-display">
          <i className="fas fa-calendar-alt me-2"></i>
          <span className="date">{formatDate(currentTime)}</span>
          <i className="fas fa-clock ms-3 me-2"></i>
          <span className="time">{formatTime(currentTime)}</span>
        </div>
      </div>

      <div className="topbar-end">
        <div className="dropdown">
          <button className="user-menu" type="button" data-bs-toggle="dropdown" aria-expanded="false">
            <i className="fas fa-user-circle"></i>
            <span className="ms-2">Admin</span>
          </button>
          <ul className="dropdown-menu dropdown-menu-end">
            <li><hr className="dropdown-divider" /></li>
            <li>
              <button className="dropdown-item text-danger" onClick={handleLogout}>
                <i className="fas fa-sign-out-alt me-2"></i>
                Cerrar Sesión
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Topbar;