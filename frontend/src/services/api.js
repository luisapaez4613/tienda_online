/**
 * api.js - Cliente HTTP para la API del backend
 * Crea una instancia de axios con la URL base y headers por defecto.
 * Todas las peticiones a /products y /orders pasan por aquí.
 */

import axios from 'axios';

// URL base de la API (ajustar el puerto si el backend usa otro, ej. 3001)
const API_URL = 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;

