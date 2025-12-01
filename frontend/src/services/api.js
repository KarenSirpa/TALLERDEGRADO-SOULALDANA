import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3001/api',
});

// Interceptor para añadir el token a todas las peticiones
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;


// ==========================================================
// Funciones para Modelos
// ==========================================================

export const createModel = async (modelData) => {
    try {
        const response = await API.post('/modelos', modelData);
        return response.data.modelo;
    } catch (error) {
        if (error.response?.data?.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al registrar el modelo.');
    }
};

export const uploadModelPhotos = async (files) => {
    try {
        const formData = new FormData();
        files.forEach(file => formData.append('fotos', file));
        
        const response = await API.post('/modelos/upload-fotos', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data.urls;
    } catch (error) {
        if (error.response?.data?.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al subir las fotos.');
    }
};

export const getModels = async () => {
    try {
        const response = await API.get('/modelos');
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al obtener los modelos.');
    }
};

export const updateModel = async (id, modelData) => {
    try {
        const response = await API.put(`/modelos/${id}`, modelData);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al actualizar el modelo.');
    }
};

export const deleteModel = async (id) => {
    try {
        const response = await API.delete(`/modelos/${id}`);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al eliminar el modelo.');
    }
};

// ==========================================================
// Funciones para Datos Antropométricos
// ==========================================================

export const createAnthropometricData = async (data) => {
    try {
        const response = await API.post('/datos-antropometricos', data);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al registrar datos antropométricos.');
    }
};

export const updateAnthropometricData = async (modelId, data) => {
    try {
        const response = await API.put(`/datos-antropometricos/${modelId}`, data);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al actualizar datos antropométricos.');
    }
};

export const getAnthropometricDataByModelId = async (modelId) => {
    try {
        const response = await API.get(`/datos-antropometricos/${modelId}`);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al obtener datos antropométricos.');
    }
};

export const deleteAnthropometricData = async (modelId) => {
    try {
        const response = await API.delete(`/datos-antropometricos/${modelId}`);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al eliminar datos antropométricos.');
    }
};

// ==========================================================
// Funciones para Experiencias
// ==========================================================

export const createExperience = async (experienceData) => {
    try {
        const response = await API.post('/experiencias', experienceData);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al registrar experiencia.');
    }
};

export const getExperiencesByModelId = async (modelId) => {
    try {
        const response = await API.get(`/experiencias/${modelId}`);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al obtener experiencias.');
    }
};

export const updateExperience = async (id, experienceData) => {
    try {
        const response = await API.put(`/experiencias/${id}`, experienceData);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al actualizar experiencia.');
    }
};

export const deleteExperience = async (id) => {
    try {
        const response = await API.delete(`/experiencias/${id}`);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al eliminar experiencia.');
    }
};

export const deleteAllExperiencesByModelId = async (modelId) => {
    try {
        const response = await API.delete(`/experiencias/modelo/${modelId}`);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al eliminar todas las experiencias del modelo.');
    }
};

// ==========================================================
// Funciones para Clientes
// ==========================================================

export const getClientes = async (page = 1, limit = 10) => {
    try {
        const response = await API.get(`/clientes?page=${page}&limit=${limit}`);
        return response.data;
    } catch (error) {
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Error al obtener los clientes');
    }
};

export const createCliente = async (clienteData) => {
    try {
        const response = await API.post('/clientes', clienteData);
        return response.data;
    } catch (error) {
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Error al crear el cliente');
    }
};

export const updateCliente = async (id, clienteData) => {
    try {
        const response = await API.put(`/clientes/${id}`, clienteData);
        return response.data;
    } catch (error) {
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Error al actualizar el cliente');
    }
};

export const deleteCliente = async (id) => {
    try {
        const response = await API.delete(`/clientes/${id}`);
        return response.data;
    } catch (error) {
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Error al eliminar el cliente');
    }
};

export const getClienteById = async (id) => {
    try {
        const response = await API.get(`/clientes/${id}`);
        return response.data;
    } catch (error) {
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Error al obtener el cliente');
    }
};

// ==========================================================
// Funciones para Contratos
// ==========================================================

export const getModelosDisponibles = async () => {
    try {
        const response = await API.get('/contratos/modelos-disponibles');
        return response.data;
    } catch (error) {
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Error al obtener las modelos disponibles');
    }
};

export const createContrato = async (contratoData) => {
    try {
        const response = await API.post('/contratos', contratoData);
        return response.data;
    } catch (error) {
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Error al crear el contrato');
    }
};

export const getContratosByCliente = async (clienteId) => {
    try {
        const response = await API.get(`/contratos/cliente/${clienteId}`);
        return response.data;
    } catch (error) {
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Error al obtener los contratos del cliente');
    }
};

export const finalizarContrato = async (contratoId) => {
    try {
        const response = await API.put(`/contratos/${contratoId}/finalizar`);
        return response.data;
    } catch (error) {
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Error al finalizar el contrato');
    }
};

export const finalizarModeloEnContrato = async (contratoId, modeloId) => {
    try {
        const response = await API.put(`/contratos/${contratoId}/modelos/${modeloId}/finalizar`);
        return response.data;
    } catch (error) {
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Error al finalizar la participación del modelo en el contrato');
    }
};

// ==========================================================
// Funciones para Reportes
// ==========================================================

export const getEstadisticas = async () => {
    try {
        const response = await API.get('/reportes/estadisticas');
        return response.data;
    } catch (error) {
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Error al obtener las estadísticas');
    }
};
