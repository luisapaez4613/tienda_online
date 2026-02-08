/**
 * ProductController.js - Controlador de productos
 * Recibe las peticiones HTTP (req, res), llama al servicio y devuelve la respuesta JSON.
 * Maneja los códigos de estado y los errores (500, 404, 400).
 */

class ProductController {
    constructor(service) {
        this.service = service;
    }

    /** GET /api/products - Listar todos los productos */
    async getAll(req, res) {
        try {
            const products = await this.service.getAllProducts();
            res.json(products);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async getById(req, res) {
        try {
            const product = await this.service.getProductById(req.params.id);
            res.json(product);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    /** POST /api/products - Crear un nuevo producto */
    async create(req, res) {
        try {
            const product = await this.service.createProduct(req.body);
            res.status(201).json(product);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async update(req, res) {
        try {
            const product = await this.service.updateProduct(req.params.id, req.body);
            res.json(product);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    /** DELETE /api/products/:id - Eliminar un producto */
    async delete(req, res) {
        try {
            await this.service.deleteProduct(req.params.id);
            res.status(204).send(); // 204 = sin contenido, éxito
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = ProductController;

