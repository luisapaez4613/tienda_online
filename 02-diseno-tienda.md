# 🎨 Diseño de la Aplicación de Tienda

## 📐 Arquitectura General

Vamos a usar **Arquitectura en Capas** (como un edificio de 3 pisos):

```
┌─────────────────────────────────────┐
│  🖥️ CAPA 1: FRONTEND (React.js)    │  ← Lo que VES
│  - Páginas web                     │
│  - Formularios                     │
│  - Botones e imágenes              │
└─────────────────────────────────────┘
              ↕ (se comunican)
┌─────────────────────────────────────┐
│  ⚙️ CAPA 2: BACKEND (Node.js)     │  ← Lo que PIENSA
│  - Lógica de negocio               │
│  - Validaciones                    │
│  - API REST                        │
└─────────────────────────────────────┘
              ↕ (se comunican)
┌─────────────────────────────────────┐
│  💾 CAPA 3: BASE DE DATOS (MySQL)  │  ← Lo que GUARDA
│  - Productos                       │
│  - Pedidos                         │
│  - Clientes                        │
└─────────────────────────────────────┘
```

---

## 🗂️ Estructura de Carpetas

```
tienda-online/
│
├── frontend/                    # Parte que ve el usuario
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/         # Componentes reutilizables
│   │   │   ├── ProductCard.jsx
│   │   │   ├── Cart.jsx
│   │   │   └── Header.jsx
│   │   ├── pages/              # Páginas completas
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Cart.jsx
│   │   │   └── Admin.jsx
│   │   ├── services/           # Servicios para API
│   │   │   └── api.js
│   │   └── App.jsx             # Componente principal
│   └── package.json
│
├── backend/                     # Parte que procesa
│   ├── src/
│   │   ├── controllers/        # Controladores (MVC)
│   │   │   ├── ProductController.js
│   │   │   └── OrderController.js
│   │   ├── models/             # Modelos de datos
│   │   │   ├── Product.js
│   │   │   └── Order.js
│   │   ├── repositories/       # Repository Pattern
│   │   │   ├── ProductRepository.js
│   │   │   └── OrderRepository.js
│   │   ├── services/           # Lógica de negocio
│   │   │   ├── ProductService.js
│   │   │   └── OrderService.js
│   │   ├── routes/             # Rutas de la API
│   │   │   ├── products.js
│   │   │   └── orders.js
│   │   ├── config/             # Configuración
│   │   │   └── database.js
│   │   └── server.js           # Archivo principal
│   └── package.json
│
└── database/                    # Scripts de base de datos
    └── schema.sql               # Estructura de tablas
```

---

## 🗄️ Diseño de la Base de Datos

### Tabla: `products` (Productos)

| Columna      | Tipo         | Descripción                    |
|--------------|--------------|--------------------------------|
| id           | INT          | ID único del producto          |
| name         | VARCHAR(100)  | Nombre del producto            |
| description  | TEXT         | Descripción detallada          |
| price        | DECIMAL(10,2)| Precio                         |
| image        | VARCHAR(255) | URL de la imagen               |
| stock_s      | INT          | Stock talla S                  |
| stock_m      | INT          | Stock talla M                  |
| stock_l      | INT          | Stock talla L                  |
| created_at   | DATETIME     | Fecha de creación              |

**Ejemplo de datos:**
```
id: 1
name: "Camiseta Azul"
description: "Camiseta de algodón 100%"
price: 25.00
image: "/images/camiseta-azul.jpg"
stock_s: 5
stock_m: 10
stock_l: 8
created_at: 2024-01-15 10:00:00
```

---

### Tabla: `orders` (Pedidos)

| Columna      | Tipo         | Descripción                    |
|--------------|--------------|--------------------------------|
| id           | INT          | ID único del pedido            |
| customer_name| VARCHAR(100) | Nombre del cliente             |
| customer_email| VARCHAR(100)| Email del cliente              |
| customer_phone| VARCHAR(20) | Teléfono del cliente           |
| customer_address| TEXT    | Dirección de entrega           |
| total        | DECIMAL(10,2)| Total a pagar                 |
| status       | VARCHAR(20)  | Estado (pending, shipped, delivered)|
| created_at   | DATETIME     | Fecha del pedido               |

**Ejemplo de datos:**
```
id: 1
customer_name: "Juan Pérez"
customer_email: "juan@email.com"
customer_phone: "1234567890"
customer_address: "Calle Principal 123"
total: 90.00
status: "pending"
created_at: 2024-01-15 14:30:00
```

---

### Tabla: `order_items` (Items del Pedido)

| Columna      | Tipo         | Descripción                    |
|--------------|--------------|--------------------------------|
| id           | INT          | ID único                        |
| order_id     | INT          | ID del pedido (relación)       |
| product_id   | INT          | ID del producto (relación)     |
| size         | VARCHAR(10)  | Talla (S, M, L)                |
| quantity     | INT          | Cantidad comprada               |
| price        | DECIMAL(10,2)| Precio al momento de compra    |

**Ejemplo de datos:**
```
id: 1
order_id: 1
product_id: 1
size: "M"
quantity: 2
price: 25.00
```

**Relación:**
- Un pedido (`order`) puede tener muchos items (`order_items`)
- Cada item pertenece a un pedido y a un producto

---

## 🔄 Flujo de Datos

### 1. Cliente Ve Productos

```
Cliente (Frontend)
    ↓
    Pide: GET /api/products
    ↓
Backend (Node.js)
    ↓
    Busca en: ProductRepository
    ↓
Base de Datos (MySQL)
    ↓
    Devuelve: Lista de productos
    ↓
Backend
    ↓
    Envía: JSON con productos
    ↓
Frontend
    ↓
    Muestra: Lista en pantalla
```

---

### 2. Cliente Agrega al Carrito

```
Cliente hace clic en "Agregar al carrito"
    ↓
Frontend guarda en memoria (estado React)
    ↓
Carrito se muestra en pantalla
    ↓
(No se guarda en base de datos todavía)
```

---

### 3. Cliente Hace un Pedido

```
Cliente llena formulario y hace clic en "Comprar"
    ↓
Frontend envía: POST /api/orders
    Datos: { productos, cliente, total }
    ↓
Backend recibe en: OrderController
    ↓
OrderService valida y procesa
    ↓
OrderRepository guarda en base de datos:
    - Crea registro en tabla "orders"
    - Crea registros en tabla "order_items"
    - Actualiza stock en tabla "products"
    ↓
Backend responde: { success: true, order_id: 1 }
    ↓
Frontend muestra: "¡Pedido realizado con éxito!"
```

---

## 🎨 Diseño de Pantallas

### Pantalla 1: Página Principal (Home)

```
┌─────────────────────────────────────────────┐
│  🏪 MI TIENDA DE ROPA          [Carrito(2)] │
├─────────────────────────────────────────────┤
│                                             │
│  ¡Bienvenido a nuestra tienda!              │
│                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │  [Imagen]│  │  [Imagen]│  │  [Imagen]│ │
│  │  Producto│  │  Producto│  │  Producto│ │
│  │  $25.00  │  │  $30.00  │  │  $40.00  │ │
│  │[Ver Más] │  │[Ver Más] │  │[Ver Más] │ │
│  └──────────┘  └──────────┘  └──────────┘ │
│                                             │
└─────────────────────────────────────────────┘
```

---

### Pantalla 2: Lista de Productos

```
┌─────────────────────────────────────────────┐
│  🏪 MI TIENDA  [Inicio] [Productos] [Carrito]│
├─────────────────────────────────────────────┤
│  Productos Disponibles                      │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │  [Foto]  Camiseta Azul               │  │
│  │          $25.00                      │  │
│  │          Tallas: S(5) M(10) L(8)     │  │
│  │          [Agregar al Carrito]        │  │
│  └───────────────────────────────────────┘  │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │  [Foto]  Camiseta Roja               │  │
│  │          $30.00                      │  │
│  │          Tallas: S(3) M(7) L(5)      │  │
│  │          [Agregar al Carrito]        │  │
│  └───────────────────────────────────────┘  │
│                                             │
└─────────────────────────────────────────────┘
```

---

### Pantalla 3: Carrito de Compras

```
┌─────────────────────────────────────────────┐
│  🛒 MI CARRITO                              │
├─────────────────────────────────────────────┤
│                                             │
│  Productos en tu carrito:                  │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │  Camiseta Azul - Talla M              │  │
│  │  Cantidad: 2  x  $25.00 = $50.00      │  │
│  │  [Eliminar]                           │  │
│  └───────────────────────────────────────┘  │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │  Pantalón Negro - Talla 32           │  │
│  │  Cantidad: 1  x  $40.00 = $40.00    │  │
│  │  [Eliminar]                           │  │
│  └───────────────────────────────────────┘  │
│                                             │
│  Total: $90.00                              │
│  [Continuar Comprando]  [Realizar Pedido]   │
│                                             │
└─────────────────────────────────────────────┘
```

---

### Pantalla 4: Formulario de Pedido

```
┌─────────────────────────────────────────────┐
│  📝 COMPLETAR PEDIDO                       │
├─────────────────────────────────────────────┤
│                                             │
│  Tus datos:                                 │
│                                             │
│  Nombre:     [________________]            │
│  Email:      [________________]            │
│  Teléfono:   [________________]            │
│  Dirección:  [________________]            │
│                                             │
│  Resumen del pedido:                       │
│  - 2x Camiseta Azul (M) = $50              │
│  - 1x Pantalón Negro (32) = $40           │
│  ─────────────────────────────             │
│  Total: $90.00                              │
│                                             │
│  [Cancelar]  [Confirmar Compra]            │
│                                             │
└─────────────────────────────────────────────┘
```

---

### Pantalla 5: Panel de Administración

```
┌─────────────────────────────────────────────┐
│  👨‍💼 ADMINISTRACIÓN                        │
│  [Productos] [Pedidos] [Estadísticas]     │
├─────────────────────────────────────────────┤
│                                             │
│  PRODUCTOS                                 │
│  [➕ Agregar Nuevo Producto]               │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │  Camiseta Azul    $25.00             │  │
│  │  Stock: S(5) M(10) L(8)              │  │
│  │  [Editar] [Eliminar]                 │  │
│  └───────────────────────────────────────┘  │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │  Camiseta Roja    $30.00              │  │
│  │  Stock: S(3) M(7) L(5)               │  │
│  │  [Editar] [Eliminar]                 │  │
│  └───────────────────────────────────────┘  │
│                                             │
└─────────────────────────────────────────────┘
```

---

## 🔌 API REST (Endpoints)

### Productos

| Método | Ruta              | Descripción                    |
|--------|-------------------|--------------------------------|
| GET    | /api/products     | Obtener todos los productos   |
| GET    | /api/products/:id| Obtener un producto            |
| POST   | /api/products     | Crear un producto (admin)      |
| PUT    | /api/products/:id | Actualizar producto (admin)    |
| DELETE | /api/products/:id| Eliminar producto (admin)      |

### Pedidos

| Método | Ruta           | Descripción                    |
|--------|----------------|--------------------------------|
| GET    | /api/orders    | Obtener todos los pedidos      |
| GET    | /api/orders/:id| Obtener un pedido              |
| POST   | /api/orders    | Crear un nuevo pedido          |
| PUT    | /api/orders/:id| Actualizar estado del pedido  |

---

## ✅ Resumen del Diseño

**Arquitectura:** En Capas (Frontend, Backend, Base de Datos)

**Patrones:**
- MVC (Model-View-Controller)
- Repository (para acceso a datos)

**Base de Datos:**
- 3 tablas: `products`, `orders`, `order_items`

**Frontend:**
- React.js con componentes reutilizables
- 5 pantallas principales

**Backend:**
- Node.js con Express
- API REST
- Validaciones y lógica de negocio

---

**¡Ahora estamos listos para construir la aplicación paso a paso!** 🚀

