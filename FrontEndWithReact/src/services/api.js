import axios from 'axios';

const API_URL = 'http://localhost:5015/api';  

const api = axios.create({
  baseURL: API_URL,
});

// Project APIs
export const projectService = {
  getAllProjects: () => api.get('/Projects'),
  getProjectById: (id) => api.get(`/Projects/${id}`),
  createProject: (projectData) => api.post('/Projects', projectData),
  updateProject: (id, projectData) => api.put(`/Projects/${id}`, projectData),
  deleteProject: (id) => api.delete(`/Projects/${id}`),
};

export default api;