# 🚀 Instrucciones Rápidas de Instalación

## Paso 1: Configurar Base de Datos

1. Abre **MySQL Workbench**
2. Conéctate a tu servidor MySQL
3. Abre el archivo `database/schema.sql`
4. Ejecuta todo el script (botón ⚡ o F5)
5. Verifica que se creó la base de datos `tienda_online` y las tablas

## Paso 2: Configurar Backend

1. Abre una terminal en la carpeta `backend`
2. Instala dependencias:
   ```bash
   npm install
   ```

3. Crea un archivo `.env` en la carpeta `backend` con este contenido:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=TU_CONTRASEÑA_MYSQL_AQUI
   DB_NAME=tienda_online
   PORT=3000
   ```
   ⚠️ **IMPORTANTE:** Reemplaza `TU_CONTRASEÑA_MYSQL_AQUI` con tu contraseña de MySQL

4. Inicia el servidor:
   ```bash
   npm run dev
   ```

5. Deberías ver:
   - ✅ Conectado a la base de datos MySQL
   - 🚀 Servidor corriendo en http://localhost:3000

## Paso 3: Configurar Frontend

1. Abre **otra terminal** en la carpeta `frontend`
2. Instala dependencias:
   ```bash
   npm install
   ```

3. Inicia la aplicación:
   ```bash
   npm start
   ```

4. Se abrirá automáticamente en `http://localhost:3001`

## ✅ Verificación

1. **Backend funcionando:**
   - Ve a `http://localhost:3000` → Deberías ver: `{"message":"¡Servidor funcionando!"}`
   - Ve a `http://localhost:3000/api/products` → Deberías ver una lista de productos en JSON

2. **Frontend funcionando:**
   - Deberías ver la página principal con productos
   - Puedes navegar entre las secciones: Inicio, Productos, Carrito, Admin

## 🎯 Pruebas Rápidas

### Como Cliente:
1. Ve a "Productos"
2. Agrega algunos productos al carrito
3. Ve al "Carrito"
4. Completa el formulario y realiza un pedido

### Como Administrador:
1. Ve a "Admin"
2. Prueba agregar un nuevo producto
3. Ve a la pestaña "Pedidos" para ver los pedidos realizados
4. Cambia el estado de un pedido

## 🐛 Problemas Comunes

### Error: "Cannot connect to database"
- Verifica que MySQL esté corriendo
- Revisa la contraseña en el archivo `.env`
- Asegúrate de que la base de datos `tienda_online` exista

### Error: "Port 3000 already in use"
- Cierra otras aplicaciones que usen el puerto 3000
- O cambia el puerto en el archivo `.env`

### Error: "Module not found"
- Ejecuta `npm install` en la carpeta correspondiente (backend o frontend)

---

**¡Listo para usar!** 🎉

