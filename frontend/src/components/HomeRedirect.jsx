import { Navigate } from 'react-router-dom';

const HomeRedirect = () => {
    // Verificar si hay un token en localStorage
    const token = localStorage.getItem('token');
    
    // Si hay token, redirige a /catalogo, si no, redirige a /web
    return <Navigate to={token ? "/catalogo" : "/web"} replace />;
};

export default HomeRedirect;