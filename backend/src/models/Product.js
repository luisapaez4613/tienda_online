/**
 * Product.js - Modelo de un producto
 * Representa un artículo de la tienda: nombre, descripción, precio e inventario por talla (S, M, L).
 */

class Product {
    constructor(id, name, description, price, image, stock_s, stock_m, stock_l) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.image = image;           // Ruta o URL de la imagen
        this.stock_s = stock_s;       // Unidades disponibles en talla S
        this.stock_m = stock_m;       // Unidades disponibles en talla M
        this.stock_l = stock_l;       // Unidades disponibles en talla L
    }
}

module.exports = Product;

