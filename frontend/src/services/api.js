import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  verifyToken: () => api.get('/auth/verify'),
}

export const petsAPI = {
  getAll: (params) => api.get('/pets', { params }),
  getById: (id) => api.get(`/pets/${id}`),
  create: (petData) => api.post('/pets', petData),
  update: (id, petData) => api.put(`/pets/${id}`, petData),
  delete: (id) => api.delete(`/pets/${id}`),
  getMyPets: () => api.get('/pets/my-pets'),
}

export const adoptionAPI = {
  createRequest: (requestData) => api.post('/adoption-requests', requestData),
  getMyRequests: () => api.get('/adoption-requests/my-requests'),
  getShelterRequests: () => api.get('/adoption-requests/shelter'),
  updateRequest: (id, status) => api.put(`/adoption-requests/${id}`, { status }),
}

export const sheltersAPI = {
  getAll: () => api.get('/shelters'),
  getById: (id) => api.get(`/shelters/${id}`),
  update: (id, shelterData) => api.put(`/shelters/${id}`, shelterData),
  verify: (id) => api.put(`/shelters/${id}/verify`),
  getAllForAdmin: () => api.get('/admin/shelters'),
}

export const usersAPI = {
  getAll: () => api.get('/admin/users'),
  update: (id, userData) => api.put(`/admin/users/${id}`, userData),
  delete: (id) => api.delete(`/admin/users/${id}`),
}

export const notificationsAPI = {
  getMyNotifications: () => api.get('/notifications'),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
}

export default api
