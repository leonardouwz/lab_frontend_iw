import axios from 'axios'

// Base URL del API REST. Se lee desde la variable de entorno de Vite.
// Por defecto usa el proxy de mismo origen "/api" (configurado en vite.config.js
// para desarrollo y en public/_redirects para Netlify), evitando CORS.
const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

const apiClient = axios.create({
  baseURL,
  headers: {
    Accept: 'application/json',
  },
  timeout: 15000,
})

export default apiClient
