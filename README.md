# 🏪 Tienda Online - Proyecto Completo

Sistema completo de tienda online desarrollado con Node.js, React.js y MySQL.

## 📋 Estructura del Proyecto

```
PROYECTO/
├── database/           # Scripts de base de datos
│   └── schema.sql
├── backend/            # Backend Node.js
│   ├── src/
│   │   ├── config/     # Configuración de BD
│   │   ├── models/     # Modelos de datos
│   │   ├── repositories/ # Acceso a datos
│   │   ├── services/   # Lógica de negocio
│   │   ├── controllers/ # Controladores
│   │   ├── routes/     # Rutas API
│   │   └── server.js   # Servidor principal
│   └── package.json
├── frontend/           # Frontend React.js
│   ├── src/
│   │   ├── components/ # Componentes reutilizables
│   │   ├── pages/      # Páginas
│   │   ├── services/   # Servicios API
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## 🚀 Instalación y Configuración

### 1. Base de Datos

1. Abre MySQL Workbench
2. Ejecuta el script `database/schema.sql` para crear la base de datos y tablas
3. Verifica que los productos de ejemplo se hayan insertado correctamente

### 2. Backend

1. Navega a la carpeta `backend`:
   ```bash
   cd backend
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Crea un archivo `.env` en la carpeta `backend` con el siguiente contenido:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=TU_CONTRASEÑA_MYSQL
   DB_NAME=tienda_online
   PORT=3000
   ```

4. Inicia el servidor:
   ```bash
   npm run dev
   ```

   El servidor estará corriendo en `http://localhost:3000`
   (Nota: `npm run dev` usa nodemon para reiniciar automáticamente cuando hay cambios)

### 3. Frontend

1. Navega a la carpeta `frontend`:
   ```bash
   cd frontend
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia la aplicación:
   ```bash
   npm start
   ```

   La aplicación se abrirá automáticamente en `http://localhost:3001`

## 📚 Funcionalidades

### Para Clientes:
- ✅ Ver catálogo de productos
- ✅ Ver detalles de productos
- ✅ Agregar productos al carrito
- ✅ Ver y gestionar el carrito
- ✅ Realizar pedidos
- ✅ Ver estado de pedidos

### Para Administradores:
- ✅ Ver todos los productos
- ✅ Agregar nuevos productos
- ✅ Editar productos existentes
- ✅ Eliminar productos
- ✅ Ver todos los pedidos
- ✅ Cambiar estado de pedidos (Pendiente, Enviado, Entregado)

## 🛠️ Tecnologías Utilizadas

- **Backend:**
  - Node.js
  - Express.js
  - MySQL2
  - CORS
  - dotenv

- **Frontend:**
  - React.js
  - React Router
  - Axios
  - CSS

- **Base de Datos:**
  - MySQL

## 📡 API Endpoints

### Productos
- `GET /api/products` - Obtener todos los productos
- `GET /api/products/:id` - Obtener un producto
- `POST /api/products` - Crear un producto
- `PUT /api/products/:id` - Actualizar un producto
- `DELETE /api/products/:id` - Eliminar un producto

### Pedidos
- `GET /api/orders` - Obtener todos los pedidos
- `GET /api/orders/:id` - Obtener un pedido
- `POST /api/orders` - Crear un pedido
- `PUT /api/orders/:id/status` - Actualizar estado del pedido

## 🎯 Arquitectura

El proyecto sigue una **Arquitectura en Capas** con los siguientes patrones:

- **MVC (Model-View-Controller)**
- **Repository Pattern** (para acceso a datos)
- **Service Layer** (para lógica de negocio)

## 📝 Notas

- Asegúrate de tener MySQL instalado y corriendo
- El backend debe estar corriendo antes de iniciar el frontend
- Los productos de ejemplo se cargan automáticamente al ejecutar el script SQL

## 🐛 Solución de Problemas

### Error de conexión a la base de datos
- Verifica que MySQL esté corriendo
- Revisa las credenciales en el archivo `.env`
- Asegúrate de que la base de datos `tienda_online` exista

### Error de puerto en uso
- Cambia el puerto en el archivo `.env` del backend
- O cierra otras aplicaciones que usen el puerto 3000

### Error al instalar dependencias
- Asegúrate de tener Node.js instalado (versión 16 o superior)
- Ejecuta `npm install` nuevamente

---

**¡Disfruta construyendo tu tienda online!** 🚀

