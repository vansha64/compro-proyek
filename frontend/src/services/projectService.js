import api from './api';

const projectService = {
  getAll: async () => {
    const response = await api.get('/projects');
    return response.data.data;
  },
  
  getOne: async (id) => {
    const response = await api.get(`/projects/${id}`);
    return response.data.data;
  },
  
  create: async (data) => {
    // data should be FormData if there's an image
    const response = await api.post('/projects', data);
    return response.data.data;
  },
  
  update: async (id, data) => {
    // Note: Laravel PUT doesn't handle FormData well. 
    // Usually we use POST with _method=PUT or send JSON if no file.
    const response = await api.post(`/projects/${id}`, data);
    return response.data.data;
  },
  
  delete: async (id) => {
    const response = await api.delete(`/projects/${id}`);
    return response.data;
  }
};

export default projectService;
