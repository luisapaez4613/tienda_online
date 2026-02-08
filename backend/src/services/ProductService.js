/**
 * ProductService.js - Lógica de negocio de productos
 * Valida datos antes de crear o actualizar y delega en el repositorio las operaciones de BD.
 */

class ProductService {
    constructor(repository) {
        this.repository = repository;
    }

    /** Obtener todos los productos */
    async getAllProducts() {
        return await this.repository.findAll();
    }

    /** Obtener un producto por ID. Lanza error si no existe */
    async getProductById(id) {
        if (!id) {
            throw new Error('ID de producto requerido');
        }
        const product = await this.repository.findById(id);
        if (!product) {
            throw new Error('Producto no encontrado');
        }
        return product;
    }

    /** Crear un producto. Valida que tenga nombre y precio > 0 */
    async createProduct(productData) {
        // Validaciones
        if (!productData.name) {
            throw new Error('El nombre del producto es requerido');
        }
        if (!productData.price || productData.price <= 0) {
            throw new Error('El precio debe ser mayor a 0');
        }

        return await this.repository.create(productData);
    }

    async updateProduct(id, productData) {
        if (!id) {
            throw new Error('ID de producto requerido');
        }
        const product = await this.repository.findById(id);
        if (!product) {
            throw new Error('Producto no encontrado');
        }
        return await this.repository.update(id, productData);
    }

    /** Eliminar un producto. Comprueba que exista antes de borrar */
    async deleteProduct(id) {
        if (!id) {
            throw new Error('ID de producto requerido');
        }
        const product = await this.repository.findById(id);
        if (!product) {
            throw new Error('Producto no encontrado');
        }
        await this.repository.delete(id);
    }
}

module.exports = ProductService;

