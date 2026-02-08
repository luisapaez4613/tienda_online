/**
 * OrderRepository.js - Acceso a datos de pedidos e ítems
 * Ejecuta las consultas SQL contra las tablas "orders" y "order_items".
 * No contiene lógica de negocio; solo lee y escribe en la base de datos.
 */

const db = require('../config/database');
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');

class OrderRepository {

    /** Obtener todos los pedidos, del más reciente al más antiguo */
    async findAll() {
        const [rows] = await db.query('SELECT * FROM orders ORDER BY created_at DESC');
        // Convertir cada fila de la BD en un objeto Order
        return rows.map(row => new Order(
            row.id,
            row.customer_name,
            row.customer_email,
            row.customer_phone,
            row.customer_address,
            row.total,
            row.status,
            row.created_at
        ));
    }

    // Obtener un pedido por ID
    async findById(id) {
        const [rows] = await db.query('SELECT * FROM orders WHERE id = ?', [id]);
        if (rows.length === 0) {
            return null;
        }
        const row = rows[0];
        return new Order(
            row.id,
            row.customer_name,
            row.customer_email,
            row.customer_phone,
            row.customer_address,
            row.total,
            row.status,
            row.created_at
        );
    }

    /** Crear un nuevo pedido con los datos del cliente y el total. Devuelve el pedido creado */
    async create(orderData) {
        const [result] = await db.query(
            'INSERT INTO orders (customer_name, customer_email, customer_phone, customer_address, total, status) VALUES (?, ?, ?, ?, ?, ?)',
            [
                orderData.customer_name,
                orderData.customer_email,
                orderData.customer_phone,
                orderData.customer_address,
                orderData.total,
                orderData.status || 'pending'
            ]
        );
        return this.findById(result.insertId);
    }

    // Actualizar estado de un pedido
    async updateStatus(id, status) {
        await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
        return this.findById(id);
    }

    /** Obtener todos los ítems (productos) que pertenecen a un pedido */
    async findItemsByOrderId(orderId) {
        const [rows] = await db.query('SELECT * FROM order_items WHERE order_id = ?', [orderId]);
        return rows.map(row => new OrderItem(
            row.id,
            row.order_id,
            row.product_id,
            row.size,
            row.quantity,
            row.price
        ));
    }

    /** Crear un ítem de pedido (una línea: producto + talla + cantidad + precio). Devuelve el ID del ítem creado */
    async createOrderItem(itemData) {
        const [result] = await db.query(
            'INSERT INTO order_items (order_id, product_id, size, quantity, price) VALUES (?, ?, ?, ?, ?)',
            [
                itemData.order_id,
                itemData.product_id,
                itemData.size,
                itemData.quantity,
                itemData.price
            ]
        );
        return result.insertId;
    }
}

module.exports = OrderRepository;

