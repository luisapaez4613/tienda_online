/**
 * productService.js - Servicio para las operaciones de productos
 * Llama al backend en /api/products para listar, crear, actualizar y eliminar productos.
 */

import api from './api';

export const productService = {

    /** GET /api/products - Obtener todos los productos */
    getAll: async () => {
        const response = await api.get('/products');
        return response.data;
    },

    /** GET /api/products/:id - Obtener un producto por ID */
    getById: async (id) => {
        const response = await api.get(`/products/${id}`);
        return response.data;
    },

    /** POST /api/products - Crear un producto (uso en panel Admin) */
    create: async (productData) => {
        const response = await api.post('/products', productData);
        return response.data;
    },

    /** PUT /api/products/:id - Actualizar un producto (uso en panel Admin) */
    update: async (id, productData) => {
        const response = await api.put(`/products/${id}`, productData);
        return response.data;
    },

    /** DELETE /api/products/:id - Eliminar un producto (uso en panel Admin) */
    delete: async (id) => {
        await api.delete(`/products/${id}`);
    }
};

