/**
 * orders.js - Rutas de la API de pedidos
 * Define las URLs y asocia cada una con el método del OrderController.
 * Sigue el patrón: Repository -> Service -> Controller -> Rutas
 */

const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/OrderController');
const OrderService = require('../services/OrderService');
const OrderRepository = require('../repositories/OrderRepository');
const ProductRepository = require('../repositories/ProductRepository');

// Crear las instancias: el servicio necesita OrderRepository y ProductRepository (para validar stock)
const orderRepository = new OrderRepository();
const productRepository = new ProductRepository();
const service = new OrderService(orderRepository, productRepository);
const controller = new OrderController(service);

// --- Rutas ---
// GET    /api/orders        -> listar todos los pedidos
router.get('/', (req, res) => controller.getAll(req, res));
// GET    /api/orders/:id    -> obtener un pedido con sus ítems
router.get('/:id', (req, res) => controller.getById(req, res));
// POST   /api/orders        -> crear un pedido (body: customer_*, items[])
router.post('/', (req, res) => controller.create(req, res));
// PUT    /api/orders/:id/status -> cambiar estado (body: { status })
router.put('/:id/status', (req, res) => controller.updateStatus(req, res));

module.exports = router;

