/**
 * server.js - Punto de entrada del servidor backend
 * Inicia Express, configura CORS, middlewares y las rutas de la API.
 */

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
// Puerto del servidor (por defecto 3000; puede sobreescribirse con variable de entorno PORT)
const PORT = process.env.PORT || 3000;

// --- MIDDLEWARES ---
// CORS: permite que el frontend (ej. React en otro puerto) haga peticiones a esta API
app.use(cors());
// express.json: interpreta el cuerpo de las peticiones en formato JSON
app.use(express.json());

// --- RUTAS DE LA API ---
// Productos: /api/products
const productsRoutes = require('./routes/products');
app.use('/api/products', productsRoutes);

// Pedidos: /api/orders
const ordersRoutes = require('./routes/orders');
app.use('/api/orders', ordersRoutes);

// Ruta de prueba para verificar que el servidor responde
app.get('/', (req, res) => {
    res.json({ message: '¡Servidor funcionando!' });
});

// Iniciar el servidor y escuchar en el puerto definido
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

