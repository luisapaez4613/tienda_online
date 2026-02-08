/**
 * OrderService.js - Lógica de negocio de pedidos
 * Valida datos, calcula totales, verifica stock y coordina la creación de pedidos
 * y sus ítems, además de la actualización de inventario.
 */

class OrderService {
    constructor(orderRepository, productRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    /** Devolver la lista de todos los pedidos */
    async getAllOrders() {
        return await this.orderRepository.findAll();
    }

    /** Obtener un pedido por ID junto con sus ítems. Lanza error si no existe */
    async getOrderById(id) {
        if (!id) {
            throw new Error('ID de pedido requerido');
        }
        const order = await this.orderRepository.findById(id);
        if (!order) {
            throw new Error('Pedido no encontrado');
        }
        const items = await this.orderRepository.findItemsByOrderId(id);
        return { ...order, items };
    }

    async createOrder(orderData) {
        // Validaciones
        if (!orderData.customer_name) {
            throw new Error('El nombre del cliente es requerido');
        }
        if (!orderData.customer_email) {
            throw new Error('El email del cliente es requerido');
        }
        if (!orderData.customer_address) {
            throw new Error('La dirección del cliente es requerida');
        }
        if (!orderData.items || orderData.items.length === 0) {
            throw new Error('El pedido debe tener al menos un producto');
        }

        // --- Validar cada ítem, comprobar stock y calcular el total ---
        let total = 0;
        const validSizes = ['S', 'M', 'L'];

        for (const item of orderData.items) {
            if (!validSizes.includes(item.size.toUpperCase())) {
                throw new Error(`Talla inválida: ${item.size}. Debe ser S, M o L`);
            }

            // Validar cantidad
            if (!item.quantity || item.quantity <= 0) {
                throw new Error('La cantidad debe ser mayor a 0');
            }

            const product = await this.productRepository.findById(item.product_id);
            if (!product) {
                throw new Error(`Producto con ID ${item.product_id} no encontrado`);
            }

            // Verificar que hay stock suficiente en la talla elegida
            const normalizedSize = item.size.toUpperCase();
            const stockColumn = `stock_${normalizedSize.toLowerCase()}`;
            const availableStock = product[stockColumn];
            if (availableStock < item.quantity) {
                throw new Error(`Stock insuficiente para ${product.name} talla ${normalizedSize}. Disponible: ${availableStock}, Solicitado: ${item.quantity}`);
            }

            total += product.price * item.quantity;
        }

        // Crear el pedido
        const order = await this.orderRepository.create({
            customer_name: orderData.customer_name,
            customer_email: orderData.customer_email,
            customer_phone: orderData.customer_phone,
            customer_address: orderData.customer_address,
            total: total,
            status: 'pending'
        });

        // --- Crear cada ítem del pedido y descontar stock ---
        for (const item of orderData.items) {
            const product = await this.productRepository.findById(item.product_id);
            await this.orderRepository.createOrderItem({
                order_id: order.id,
                product_id: item.product_id,
                size: item.size,
                quantity: item.quantity,
                price: product.price
            });

            // Actualizar stock
            await this.productRepository.updateStock(item.product_id, item.size, item.quantity);
        }

        return this.getOrderById(order.id);
    }

    /** Cambiar el estado de un pedido. Solo acepta: pending, shipped, delivered */
    async updateOrderStatus(id, status) {
        if (!id) {
            throw new Error('ID de pedido requerido');
        }
        const validStatuses = ['pending', 'shipped', 'delivered'];
        if (!validStatuses.includes(status)) {
            throw new Error(`Estado inválido. Debe ser uno de: ${validStatuses.join(', ')}`);
        }
        return await this.orderRepository.updateStatus(id, status);
    }
}

module.exports = OrderService;

