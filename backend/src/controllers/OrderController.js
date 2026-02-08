/**
 * OrderController.js - Controlador de pedidos
 * Recibe las peticiones HTTP (req, res), llama al servicio y devuelve la respuesta JSON.
 * Maneja los códigos de estado y los errores (500, 404, 400).
 */

class OrderController {
    constructor(service) {
        this.service = service;
    }

    /** GET /api/orders - Listar todos los pedidos */
    async getAll(req, res) {
        try {
            const orders = await this.service.getAllOrders();
            res.json(orders);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async getById(req, res) {
        try {
            const order = await this.service.getOrderById(req.params.id);
            res.json(order);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    /** POST /api/orders - Crear un nuevo pedido (cuerpo: cliente + items) */
    async create(req, res) {
        try {
            const order = await this.service.createOrder(req.body);
            res.status(201).json(order);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    /** PUT /api/orders/:id/status - Actualizar el estado de un pedido (cuerpo: { status }) */
    async updateStatus(req, res) {
        try {
            const order = await this.service.updateOrderStatus(req.params.id, req.body.status);
            res.json(order);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = OrderController;

