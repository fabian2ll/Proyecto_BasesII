import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Especie API
export const especieAPI = {
  getAll: () => api.get('/especie/findAll'),
  getById: (id) => api.get(`/especie/getById/${id}`),
  create: (especie) => api.post('/especie/save', especie),
  update: (id, especie) => api.put(`/especie/update/${id}`, especie),
  delete: (id) => api.delete(`/especie/deleteById/${id}`),
};

// Ubicacion API
export const ubicacionAPI = {
  getAll: () => api.get('/ubicacion/findAll'),
  getById: (id) => api.get(`/ubicacion/getById/${id}`),
  create: (ubicacion) => api.post('/ubicacion/save', ubicacion),
  update: (id, ubicacion) => api.put(`/ubicacion/update/${id}`, ubicacion),
  delete: (id) => api.delete(`/ubicacion/deleteById/${id}`),
};

// Impacto API
export const impactoAPI = {
  getAll: () => api.get('/impacto/findAll'),
  getById: (id) => api.get(`/impacto/getById/${id}`),
  create: (impacto) => api.post('/impacto/save', impacto),
  update: (id, impacto) => api.put(`/impacto/update/${id}`, impacto),
  delete: (id) => api.delete(`/impacto/deleteById/${id}`),
};

// MetodoControl API
export const metodoControlAPI = {
  getAll: () => api.get('/metodoControl/findAll'),
  getById: (id) => api.get(`/metodoControl/getById/${id}`),
  create: (metodo) => api.post('/metodoControl/save', metodo),
  update: (id, metodo) => api.put(`/metodoControl/update/${id}`, metodo),
  delete: (id) => api.delete(`/metodoControl/deleteById/${id}`),
};

// EspecieUbicacion API
export const especieUbicacionAPI = {
  getAll: () => api.get('/especie-ubicacion/findAll'),
  create: (data) => api.post('/especie-ubicacion/save', data),
  delete: (idEspecie, idUbicacion) => 
    api.delete(`/especie-ubicacion/delete/${idEspecie}/${idUbicacion}`),
};

// EspecieImpacto API
export const especieImpactoAPI = {
  getAll: () => api.get('/especie-impacto/findAll'),
  create: (data) => api.post('/especie-impacto/save', data),
  delete: (idEspecie, idImpacto) => 
    api.delete(`/especie-impacto/delete/${idEspecie}/${idImpacto}`),
};

// EspecieMetodoControl API
export const especieMetodoControlAPI = {
  getAll: () => api.get('/especieMetodoControl/findAll'),
  create: (data) => api.post('/especieMetodoControl/save', data),
  delete: (idEspecie, idMetodo) => 
    api.delete(`/especieMetodoControl/delete/${idEspecie}/${idMetodo}`),
};

export default api;