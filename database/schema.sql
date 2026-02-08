-- Base de datos para Tienda Online
CREATE DATABASE IF NOT EXISTS tienda_online;
USE tienda_online;

-- Tabla de Productos
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image VARCHAR(255),
    stock_s INT DEFAULT 0,
    stock_m INT DEFAULT 0,
    stock_l INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Pedidos
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    customer_email VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20),
    customer_address TEXT NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Items del Pedido
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    size VARCHAR(10) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Insertar productos de ejemplo
INSERT INTO products (name, description, price, image, stock_s, stock_m, stock_l) VALUES
('Camiseta Azul', 'Camiseta de algodón 100% color azul', 25.00, '/images/camiseta-azul.jpg', 5, 10, 8),
('Camiseta Roja', 'Camiseta de algodón 100% color rojo', 30.00, '/images/camiseta-roja.jpg', 3, 7, 5),
('Pantalón Negro', 'Pantalón de mezclilla color negro', 40.00, '/images/pantalon-negro.jpg', 2, 5, 4),
('Pantalón Azul', 'Pantalón de mezclilla color azul', 45.00, '/images/pantalon-azul.jpg', 4, 6, 3);

