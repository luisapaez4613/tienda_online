/**
 * OrderItem.js - Modelo de un ítem (línea) de un pedido
 * Cada ítem representa un producto dentro de un pedido: talla, cantidad y precio.
 */

class OrderItem {
    constructor(id, order_id, product_id, size, quantity, price) {
        this.id = id;
        this.order_id = order_id;     // ID del pedido al que pertenece
        this.product_id = product_id; // ID del producto
        this.size = size;             // Talla: S, M o L
        this.quantity = quantity;     // Cantidad comprada
        this.price = price;           // Precio unitario en el momento de la compra
    }
}

module.exports = OrderItem;

