/**
 * products.js - Rutas de la API de productos
 * Define las URLs y asocia cada una con el método del ProductController.
 * Sigue el patrón: Repository -> Service -> Controller -> Rutas
 */

const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/ProductController');
const ProductService = require('../services/ProductService');
const ProductRepository = require('../repositories/ProductRepository');

// Crear las instancias en cadena: Repository -> Service -> Controller
const repository = new ProductRepository();
const service = new ProductService(repository);
const controller = new ProductController(service);

// --- Rutas ---
// GET    /api/products   -> listar todos los productos
router.get('/', (req, res) => controller.getAll(req, res));
// GET    /api/products/:id -> obtener un producto por ID
router.get('/:id', (req, res) => controller.getById(req, res));
// POST   /api/products   -> crear un producto
router.post('/', (req, res) => controller.create(req, res));
// PUT    /api/products/:id -> actualizar un producto
router.put('/:id', (req, res) => controller.update(req, res));
// DELETE /api/products/:id -> eliminar un producto
router.delete('/:id', (req, res) => controller.delete(req, res));

module.exports = router;

