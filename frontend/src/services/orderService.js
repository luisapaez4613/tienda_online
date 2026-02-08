/**
 * orderService.js - Servicio para las operaciones de pedidos
 * Llama al backend en /api/orders para listar, crear y actualizar el estado de pedidos.
 */

import api from './api';

export const orderService = {

    /** GET /api/orders - Obtener todos los pedidos (uso en panel Admin) */
    getAll: async () => {
        const response = await api.get('/orders');
        return response.data;
    },

    /** GET /api/orders/:id - Obtener un pedido por ID con sus ítems */
    getById: async (id) => {
        const response = await api.get(`/orders/${id}`);
        return response.data;
    },

    /** POST /api/orders - Crear un nuevo pedido (desde el carrito: datos del cliente + items) */
    create: async (orderData) => {
        const response = await api.post('/orders', orderData);
        return response.data;
    },

    /** PUT /api/orders/:id/status - Actualizar el estado de un pedido (pending, shipped, delivered) */
    updateStatus: async (id, status) => {
        const response = await api.put(`/orders/${id}/status`, { status });
        return response.data;
    }
};

