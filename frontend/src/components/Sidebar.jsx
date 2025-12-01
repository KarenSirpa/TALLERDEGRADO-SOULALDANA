import { Link, useLocation } from 'react-router-dom';
import '../styles/sidebarNew3.css';

const menuItems = [
  {
    path: '/catalogo',
    icon: 'fas fa-book',
    label: 'Catálogo'
  },
  {
    path: '/registro-modelos',
    icon: 'fas fa-user-plus',
    label: 'Registro de Modelos'
  },
  {
    path: '/clientes',
    icon: 'fas fa-building',
    label: 'Clientes'
  },
  {
    path: '/reportes',
    icon: 'fas fa-chart-line',
    label: 'Reportes y Estadísticas'
  },
  {
    path: '/solicitudes',
    icon: 'fas fa-clipboard-list',
    label: 'Solicitudes'
  }
];

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();

  return (
    <aside 
      className="sidebar" 
      style={{ 
        transform: isOpen ? 'translateX(0)' : 'translateX(-100%)'
      }}
    >
      <div className="sidebar-header">
        <button className="close-sidebar" onClick={toggleSidebar}>
          <i className="fas fa-times"></i>
        </button>
        <div className="logo-container">
          <img 
            src="/images/logoSoulAldana.jpeg" 
            alt="Soul Aldana"
            className="logo"
          />
        </div>
        <h1 className="brand-name">Soul Aldana</h1>
        <p className="brand-description">Gestión de Modelos</p>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            onClick={toggleSidebar}
          >
            <i className={`${item.icon} nav-icon`}></i>
            <span className="nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p className="version">v1.0.0</p>
        <p className="copyright">&copy; 2025 Soul Aldana</p>
      </div>
    </aside>
  );
};

export default Sidebar;