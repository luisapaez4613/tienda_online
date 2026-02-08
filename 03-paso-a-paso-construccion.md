# 🛠️ Construcción Paso a Paso: Tienda Online

## 📋 Índice

1. [Instalación de Herramientas](#1-instalación-de-herramientas)
2. [Crear la Base de Datos](#2-crear-la-base-de-datos)
3. [Crear el Backend (Node.js)](#3-crear-el-backend-nodejs)
4. [Crear el Frontend (React.js)](#4-crear-el-frontend-reactjs)
5. [Conectar Todo](#5-conectar-todo)

---

## 1. Instalación de Herramientas

### Paso 1.1: Instalar Node.js

**¿Qué es Node.js?** Es como el motor que hace funcionar nuestro servidor.

**Cómo instalarlo:**
1. Ve a: https://nodejs.org/
2. Descarga la versión LTS (Long Term Support)
3. Ejecuta el instalador
4. Sigue las instrucciones (solo haz clic en "Siguiente")
5. Reinicia tu computadora

**Verificar instalación:**
1. Abre la terminal (PowerShell en Windows)
2. Escribe: `node --version`
3. Deberías ver algo como: `v20.10.0`
4. Escribe: `npm --version`
5. Deberías ver algo como: `10.2.3`

✅ **Si ves números, está instalado correctamente.**

---

### Paso 1.2: Instalar MySQL Workbench

**¿Qué es MySQL Workbench?** Es una herramienta visual para trabajar con bases de datos.

**Cómo instalarlo:**
1. Ve a: https://dev.mysql.com/downloads/workbench/
2. Descarga MySQL Workbench para Windows
3. Ejecuta el instalador
4. Sigue las instrucciones
5. Durante la instalación, te pedirá una contraseña para MySQL
   - **¡Anótala!** La necesitarás después
   - Ejemplo: `mipassword123`

**Verificar instalación:**
1. Abre MySQL Workbench desde el menú de inicio
2. Deberías ver la pantalla principal

✅ **Si se abre MySQL Workbench, está instalado.**

---

### Paso 1.3: Instalar Visual Studio Code (Opcional pero Recomendado)

**¿Qué es VS Code?** Es un editor de código muy bueno y gratis.

**Cómo instalarlo:**
1. Ve a: https://code.visualstudio.com/
2. Descarga para Windows
3. Ejecuta el instalador
4. Durante la instalación, marca la opción "Add to PATH"
5. Instala

---

## 2. Crear la Base de Datos

### Paso 2.1: Abrir MySQL Workbench

1. Abre MySQL Workbench
2. Verás una conexión llamada "Local instance MySQL" o similar
3. Haz doble clic en ella
4. Te pedirá la contraseña que pusiste durante la instalación
5. Ingresa la contraseña y haz clic en "OK"

✅ **Si ves una pantalla con pestañas, estás conectado.**

---

### Paso 2.2: Crear la Base de Datos

1. En MySQL Workbench, verás un área de texto grande
2. Escribe esto:

```sql
CREATE DATABASE tienda_online;
```

3. Selecciona todo el texto (Ctrl + A)
4. Haz clic en el botón del rayo ⚡ (Execute)
5. Deberías ver un mensaje verde: "Success"

✅ **Base de datos creada.**

---

### Paso 2.3: Seleccionar la Base de Datos

1. Escribe esto en MySQL Workbench:

```sql
USE tienda_online;
```

2. Haz clic en el botón del rayo ⚡
3. Deberías ver: "Success"

✅ **Ahora estamos trabajando con nuestra base de datos.**

---

### Paso 2.4: Crear la Tabla de Productos

1. Copia y pega esto en MySQL Workbench:

```sql
CREATE TABLE products (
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
```

2. Haz clic en el botón del rayo ⚡
3. Deberías ver: "Success"

✅ **Tabla de productos creada.**

---

### Paso 2.5: Crear la Tabla de Pedidos

1. Copia y pega esto:

```sql
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    customer_email VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20),
    customer_address TEXT NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

2. Haz clic en el botón del rayo ⚡
3. Deberías ver: "Success"

✅ **Tabla de pedidos creada.**

---

### Paso 2.6: Crear la Tabla de Items del Pedido

1. Copia y pega esto:

```sql
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    size VARCHAR(10) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);
```

2. Haz clic en el botón del rayo ⚡
3. Deberías ver: "Success"

✅ **Tabla de items creada.**

---

### Paso 2.7: Agregar Productos de Ejemplo

1. Copia y pega esto:

```sql
INSERT INTO products (name, description, price, image, stock_s, stock_m, stock_l) VALUES
('Camiseta Azul', 'Camiseta de algodón 100% color azul', 25.00, '/images/camiseta-azul.jpg', 5, 10, 8),
('Camiseta Roja', 'Camiseta de algodón 100% color rojo', 30.00, '/images/camiseta-roja.jpg', 3, 7, 5),
('Pantalón Negro', 'Pantalón de mezclilla color negro', 40.00, '/images/pantalon-negro.jpg', 2, 5, 4),
('Pantalón Azul', 'Pantalón de mezclilla color azul', 45.00, '/images/pantalon-azul.jpg', 4, 6, 3);
```

2. Haz clic en el botón del rayo ⚡
3. Deberías ver: "4 row(s) affected"

✅ **Productos de ejemplo agregados.**

---

### Paso 2.8: Verificar que Todo Está Bien

1. Escribe esto:

```sql
SELECT * FROM products;
```

2. Haz clic en el botón del rayo ⚡
3. Deberías ver una tabla con 4 productos

✅ **¡Base de datos lista!**

---

## 3. Crear el Backend (Node.js)

### Paso 3.1: Crear la Carpeta del Proyecto

1. Abre PowerShell (o terminal)
2. Navega a donde quieres tu proyecto (ejemplo: Escritorio)
   - Escribe: `cd Desktop`
3. Crea una carpeta para el proyecto:
   - Escribe: `mkdir tienda-online`
4. Entra a la carpeta:
   - Escribe: `cd tienda-online`
5. Crea la carpeta del backend:
   - Escribe: `mkdir backend`
6. Entra a la carpeta backend:
   - Escribe: `cd backend`

✅ **Carpetas creadas.**

---

### Paso 3.2: Inicializar el Proyecto Node.js

1. En la terminal (debes estar en la carpeta `backend`), escribe:

```bash
npm init -y
```

2. Esto creará un archivo `package.json`

✅ **Proyecto inicializado.**

---

### Paso 3.3: Instalar las Dependencias

**¿Qué son las dependencias?** Son librerías que necesitamos para que nuestro código funcione.

1. Instala Express (framework para crear el servidor):

```bash
npm install express
```

2. Instala MySQL2 (para conectar con la base de datos):

```bash
npm install mysql2
```

3. Instala CORS (para permitir que el frontend se comunique):

```bash
npm install cors
```

4. Instala dotenv (para variables de entorno):

```bash
npm install dotenv
```

✅ **Dependencias instaladas.**

---

### Paso 3.4: Crear la Estructura de Carpetas

1. Crea las carpetas (una por una):

```bash
mkdir src
cd src
mkdir controllers
mkdir models
mkdir repositories
mkdir services
mkdir routes
mkdir config
cd ..
```

✅ **Estructura creada.**

---

### Paso 3.5: Crear el Archivo de Configuración de la Base de Datos

1. Crea un archivo llamado `.env` en la carpeta `backend`:

**Contenido del archivo `.env`:**

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=TU_CONTRASEÑA_AQUI
DB_NAME=tienda_online
PORT=3000
```

**⚠️ IMPORTANTE:** Reemplaza `TU_CONTRASEÑA_AQUI` con la contraseña de MySQL que pusiste durante la instalación.

2. Guarda el archivo

✅ **Configuración lista.**

---

### Paso 3.6: Crear la Conexión a la Base de Datos

1. Crea el archivo: `backend/src/config/database.js`

**Contenido:**

```javascript
const mysql = require('mysql2');
require('dotenv').config();

// Crear la conexión a la base de datos
const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Conectar
connection.connect((error) => {
    if (error) {
        console.error('Error conectando a la base de datos:', error);
        return;
    }
    console.log('✅ Conectado a la base de datos MySQL');
});

// Convertir a promesas (para usar async/await)
const db = connection.promise();

module.exports = db;
```

2. Guarda el archivo

✅ **Conexión creada.**

---

### Paso 3.7: Crear el Modelo de Producto

1. Crea el archivo: `backend/src/models/Product.js`

**Contenido:**

```javascript
class Product {
    constructor(id, name, description, price, image, stock_s, stock_m, stock_l) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.image = image;
        this.stock_s = stock_s;
        this.stock_m = stock_m;
        this.stock_l = stock_l;
    }
}

module.exports = Product;
```

2. Guarda el archivo

✅ **Modelo creado.**

---

### Paso 3.8: Crear el Repository de Productos

1. Crea el archivo: `backend/src/repositories/ProductRepository.js`

**Contenido:**

```javascript
const db = require('../config/database');
const Product = require('../models/Product');

class ProductRepository {
    // Obtener todos los productos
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

    // Obtener un producto por ID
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

    // Crear un producto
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

    // Actualizar stock después de una compra
    async updateStock(productId, size, quantity) {
        const sizeColumn = `stock_${size.toLowerCase()}`;
        await db.query(
            `UPDATE products SET ${sizeColumn} = ${sizeColumn} - ? WHERE id = ?`,
            [quantity, productId]
        );
    }
}

module.exports = ProductRepository;
```

2. Guarda el archivo

✅ **Repository creado.**

---

### Paso 3.9: Crear el Service de Productos

1. Crea el archivo: `backend/src/services/ProductService.js`

**Contenido:**

```javascript
class ProductService {
    constructor(repository) {
        this.repository = repository;
    }

    async getAllProducts() {
        return await this.repository.findAll();
    }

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
}

module.exports = ProductService;
```

2. Guarda el archivo

✅ **Service creado.**

---

### Paso 3.10: Crear el Controller de Productos

1. Crea el archivo: `backend/src/controllers/ProductController.js`

**Contenido:**

```javascript
class ProductController {
    constructor(service) {
        this.service = service;
    }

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

    async create(req, res) {
        try {
            const product = await this.service.createProduct(req.body);
            res.status(201).json(product);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = ProductController;
```

2. Guarda el archivo

✅ **Controller creado.**

---

### Paso 3.11: Crear las Rutas de Productos

1. Crea el archivo: `backend/src/routes/products.js`

**Contenido:**

```javascript
const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/ProductController');
const ProductService = require('../services/ProductService');
const ProductRepository = require('../repositories/ProductRepository');
const db = require('../config/database');

// Inicializar dependencias
const repository = new ProductRepository();
const service = new ProductService(repository);
const controller = new ProductController(service);

// Rutas
router.get('/', (req, res) => controller.getAll(req, res));
router.get('/:id', (req, res) => controller.getById(req, res));
router.post('/', (req, res) => controller.create(req, res));

module.exports = router;
```

2. Guarda el archivo

✅ **Rutas creadas.**

---

### Paso 3.12: Crear el Servidor Principal

1. Crea el archivo: `backend/src/server.js`

**Contenido:**

```javascript
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Permite que el frontend se comunique
app.use(express.json()); // Permite recibir datos JSON

// Rutas
const productsRoutes = require('./routes/products');
app.use('/api/products', productsRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ message: '¡Servidor funcionando!' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
```

2. Guarda el archivo

✅ **Servidor creado.**

---

### Paso 3.13: Probar el Backend

1. En la terminal (debes estar en la carpeta `backend`), escribe:

```bash
node src/server.js
```

2. Deberías ver:
   - `✅ Conectado a la base de datos MySQL`
   - `🚀 Servidor corriendo en http://localhost:3000`

3. Abre tu navegador y ve a: `http://localhost:3000`
4. Deberías ver: `{"message":"¡Servidor funcionando!"}`

5. Ve a: `http://localhost:3000/api/products`
6. Deberías ver una lista de productos en formato JSON

✅ **¡Backend funcionando!**

**Para detener el servidor:** Presiona `Ctrl + C` en la terminal

---

## 4. Crear el Frontend (React.js)

### Paso 4.1: Crear el Proyecto React

1. Abre una nueva terminal
2. Ve a la carpeta del proyecto (no dentro de `backend`):
   - Escribe: `cd ..` (si estás en backend)
   - O navega a donde creaste `tienda-online`
3. Crea el proyecto React:

```bash
npx create-react-app frontend
```

**⚠️ Esto puede tardar varios minutos. Ten paciencia.**

4. Cuando termine, entra a la carpeta:
   - Escribe: `cd frontend`

✅ **Proyecto React creado.**

---

### Paso 4.2: Instalar Dependencias Adicionales

1. Instala axios (para hacer peticiones HTTP):

```bash
npm install axios
```

✅ **Dependencias instaladas.**

---

### Paso 4.3: Crear el Servicio de API

1. Crea la carpeta `services`:
   - Escribe: `mkdir src/services`
2. Crea el archivo: `frontend/src/services/api.js`

**Contenido:**

```javascript
import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;
```

2. Guarda el archivo

✅ **Servicio de API creado.**

---

### Paso 4.4: Crear el Servicio de Productos

1. Crea el archivo: `frontend/src/services/productService.js`

**Contenido:**

```javascript
import api from './api';

export const productService = {
    // Obtener todos los productos
    getAll: async () => {
        const response = await api.get('/products');
        return response.data;
    },

    // Obtener un producto por ID
    getById: async (id) => {
        const response = await api.get(`/products/${id}`);
        return response.data;
    }
};
```

2. Guarda el archivo

✅ **Servicio de productos creado.**

---

### Paso 4.5: Crear el Componente ProductCard

1. Crea la carpeta `components`:
   - Escribe: `mkdir src/components`
2. Crea el archivo: `frontend/src/components/ProductCard.jsx`

**Contenido:**

```javascript
import React from 'react';

function ProductCard({ product, onAddToCart }) {
    return (
        <div style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '20px',
            margin: '10px',
            width: '250px',
            textAlign: 'center'
        }}>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: 'green' }}>
                ${product.price}
            </p>
            <p>
                Stock: S({product.stock_s}) M({product.stock_m}) L({product.stock_l})
            </p>
            <button
                onClick={() => onAddToCart(product)}
                style={{
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '5px',
                    cursor: 'pointer'
                }}
            >
                Agregar al Carrito
            </button>
        </div>
    );
}

export default ProductCard;
```

2. Guarda el archivo

✅ **Componente ProductCard creado.**

---

### Paso 4.6: Crear la Página de Productos

1. Crea la carpeta `pages`:
   - Escribe: `mkdir src/pages`
2. Crea el archivo: `frontend/src/pages/Products.jsx`

**Contenido:**

```javascript
import React, { useState, useEffect } from 'react';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const data = await productService.getAll();
                setProducts(data);
            } catch (error) {
                console.error('Error cargando productos:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchProducts();
    }, []);

    const addToCart = (product) => {
        setCart([...cart, product]);
        alert(`${product.name} agregado al carrito!`);
    };

    if (loading) {
        return <div>Cargando productos...</div>;
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>Productos Disponibles</h1>
            <p>Carrito: {cart.length} productos</p>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={addToCart}
                    />
                ))}
            </div>
        </div>
    );
}

export default Products;
```

2. Guarda el archivo

✅ **Página de productos creada.**

---

### Paso 4.7: Actualizar App.js

1. Abre el archivo: `frontend/src/App.js`
2. Reemplaza todo el contenido con:

```javascript
import React from 'react';
import Products from './pages/Products';
import './App.css';

function App() {
  return (
    <div className="App">
      <header style={{
        backgroundColor: '#333',
        color: 'white',
        padding: '20px',
        textAlign: 'center'
      }}>
        <h1>🏪 Mi Tienda de Ropa</h1>
      </header>
      <Products />
    </div>
  );
}

export default App;
```

3. Guarda el archivo

✅ **App.js actualizado.**

---

### Paso 4.8: Probar el Frontend

1. Asegúrate de que el backend esté corriendo (Paso 3.13)
2. En una nueva terminal, ve a la carpeta `frontend`:
   - Escribe: `cd frontend`
3. Inicia el servidor de desarrollo:

```bash
npm start
```

4. Se abrirá automáticamente en tu navegador: `http://localhost:3001`
5. Deberías ver:
   - El título "Mi Tienda de Ropa"
   - Una lista de productos
   - Botones "Agregar al Carrito"

✅ **¡Frontend funcionando!**

---

## 5. Conectar Todo

### Paso 5.1: Verificar que Todo Funciona

1. **Backend corriendo:**
   - Terminal 1: `cd backend` → `node src/server.js`
   - Deberías ver: `🚀 Servidor corriendo en http://localhost:3000`

2. **Frontend corriendo:**
   - Terminal 2: `cd frontend` → `npm start`
   - Deberías ver la aplicación en el navegador

3. **Base de datos:**
   - MySQL Workbench abierto y conectado

✅ **Todo conectado y funcionando.**

---

### Paso 5.2: Probar la Aplicación Completa

1. En el navegador, deberías ver los productos
2. Haz clic en "Agregar al Carrito" de algún producto
3. Deberías ver un mensaje de confirmación
4. El contador de carrito debería aumentar

✅ **¡Aplicación funcionando!**

---

## 🎉 ¡Felicidades!

Has construido una aplicación completa de tienda online con:
- ✅ Base de datos MySQL
- ✅ Backend con Node.js
- ✅ Frontend con React.js
- ✅ Todo conectado y funcionando

---

## 📝 Próximos Pasos (Opcional)

1. Agregar más funcionalidades al carrito
2. Crear el formulario de pedidos
3. Agregar el panel de administración
4. Mejorar el diseño con CSS
5. Agregar más validaciones

---

## ❓ Solución de Problemas

### Error: "Cannot connect to database"
- Verifica que MySQL esté corriendo
- Verifica la contraseña en el archivo `.env`

### Error: "Cannot find module"
- Ejecuta `npm install` en la carpeta correspondiente

### Error: "Port already in use"
- Cierra otras aplicaciones que usen el puerto 3000
- O cambia el puerto en el archivo `.env`

---

**¡Has completado la construcción básica de tu tienda online!** 🚀

