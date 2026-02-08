/**
 * Order.js - Modelo de un pedido (orden)
 * Representa los datos de un pedido: datos del cliente, total y estado.
 * No accede a la base de datos; solo estructura la información.
 */

class Order {
    constructor(id, customer_name, customer_email, customer_phone, customer_address, total, status, created_at) {
        this.id = id;
        this.customer_name = customer_name;   // Nombre del cliente
        this.customer_email = customer_email; // Email del cliente
        this.customer_phone = customer_phone; // Teléfono (opcional)
        this.customer_address = customer_address; // Dirección de envío
        this.total = total;                   // Total a pagar
        this.status = status;                 // Estado: pending, shipped, delivered
        this.created_at = created_at;         // Fecha de creación
    }
}

module.exports = Order;

