import { Route, BrowserRouter as Router, Routes, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/dashboard';
import Login from './pages/login';
import RequireAuth from './components/RequireAuth';
import HomeRedirect from './components/HomeRedirect';
import ModelForm from './pages/ModelFormNew';
import Clientes from './pages/Clientes';
import Reportes from './pages/Reportes';
import PostulacionForm from './pages/PostulacionForm';
import LandingPage from './pages/LandingPage';
import Solicitudes from './pages/Solicitudes';

// CSS global
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/owl.carousel.min.css';
import './styles/style.css';
import './styles/custom.css';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/web" element={<LandingPage />} />
        <Route path="/web/postulacion" element={<PostulacionForm />} />
        <Route path="/login" element={<Login />} />
        <Route element={<RequireAuth><Layout /></RequireAuth>}>
          <Route path="/catalogo" element={<Dashboard />} />
          <Route path="/modelos" element={<Dashboard />} />
          <Route path="/registro-modelos" element={<ModelForm />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/solicitudes" element={<Solicitudes />} />
          <Route path="/eventos" element={<Dashboard />} />
          <Route path="/reportes" element={<Reportes />} />
          <Route path="/ajustes" element={<Dashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}