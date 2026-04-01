import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
})

export const loginUser    = (data) => api.post('/auth/login', data)
export const registerUser = (data) => api.post('/auth/register', data)
export const logoutUser   = ()     => api.post('/auth/logout')
export const getTasks     = ()          => api.get('/tasks')
export const createTask   = (data)      => api.post('/tasks', data)
export const updateTask   = (id, data)  => api.put(`/tasks/${id}`, data)
export const deleteTask   = (id)        => api.delete(`/tasks/${id}`)
export const getAnalytics = () => api.get('/analytics')
export const getMe        = ()     => api.get('/users/me')
export const updateMe     = (data) => api.put('/users/me', data)

export default api