import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3001/api',
});

// Interceptor para agregar el token a todas las peticiones
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ==========================================================
// Funciones de Autenticación
// ==========================================================

export const login = async (credentials) => {
    try {
        const response = await API.post('/login', credentials);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('usuario', JSON.stringify(response.data.usuario));
        }
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al iniciar sesión');
    }
};

export const cerrarSesion = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
};

export default API;