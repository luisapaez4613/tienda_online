/**
 * ProductRepository.js - Acceso a datos de productos
 * Ejecuta las consultas SQL contra la tabla "products".
 * No contiene lógica de negocio; solo lee y escribe en la base de datos.
 */

const db = require('../config/database');
const Product = require('../models/Product');

class ProductRepository {

    /** Obtener todos los productos, del más reciente al más antiguo */
    async findAll() {
        const [rows] = await db.query('SELECT * FROM products ORDER BY created_at DESC');
        return rows.map(row => new Product(
            row.id,
            row.name,
            row.description,
            row.price,
            row.image,
            row.stock_s,
            row.stock_m,
            row.stock_l
        ));
    }

    /** Obtener un producto por ID. Devuelve null si no existe */
    async findById(id) {
        const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
        if (rows.length === 0) {
            return null;
        }
        const row = rows[0];
        return new Product(
            row.id,
            row.name,
            row.description,
            row.price,
            row.image,
            row.stock_s,
            row.stock_m,
            row.stock_l
        );
    }

    /** Crear un nuevo producto. Devuelve el producto creado */
    async create(productData) {
        const [result] = await db.query(
            'INSERT INTO products (name, description, price, image, stock_s, stock_m, stock_l) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [
                productData.name,
                productData.description,
                productData.price,
                productData.image,
                productData.stock_s || 0,
                productData.stock_m || 0,
                productData.stock_l || 0
            ]
        );
        return this.findById(result.insertId);
    }

    // Actualizar un producto
    async update(id, productData) {
        await db.query(
            'UPDATE products SET name = ?, description = ?, price = ?, image = ?, stock_s = ?, stock_m = ?, stock_l = ? WHERE id = ?',
            [
                productData.name,
                productData.description,
                productData.price,
                productData.image,
                productData.stock_s || 0,
                productData.stock_m || 0,
                productData.stock_l || 0,
                id
            ]
        );
        return this.findById(id);
    }

    /** Eliminar un producto por ID */
    async delete(id) {
        await db.query('DELETE FROM products WHERE id = ?', [id]);
    }

    /**
     * Reducir el stock de un producto en una talla concreta (se usa al confirmar una compra).
     * Solo acepta tallas S, M, L para evitar errores o inyección SQL.
     */
    async updateStock(productId, size, quantity) {
        // Validar que el tamaño sea válido para prevenir SQL injection
        const validSizes = ['s', 'm', 'l'];
        const normalizedSize = size.toLowerCase();
        if (!validSizes.includes(normalizedSize)) {
            throw new Error(`Talla inválida: ${size}. Debe ser S, M o L`);
        }

        const sizeColumn = `stock_${normalizedSize}`;
        await db.query(
            `UPDATE products SET ${sizeColumn} = ${sizeColumn} - ? WHERE id = ?`,
            [quantity, productId]
        );
    }
}

module.exports = ProductRepository;

