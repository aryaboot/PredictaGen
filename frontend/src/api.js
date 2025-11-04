import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth endpoints
export const register = async (userData) => {
  const response = await api.post('/api/auth/register', userData)
  return response.data
}

export const login = async (credentials) => {
  const response = await api.post('/api/auth/login', credentials)
  return response.data
}

export const getCurrentUser = async () => {
  const response = await api.get('/api/auth/me')
  return response.data
}

// Prediction endpoints
export const predict = async (predictionData) => {
  const response = await api.post('/api/predict', predictionData)
  return response.data
}

export const getPredictionHistory = async () => {
  const response = await api.get('/api/predictions/history')
  return response.data
}

// Disease endpoints
export const getDiseases = async () => {
  const response = await api.get('/api/diseases')
  return response.data
}

export default api

