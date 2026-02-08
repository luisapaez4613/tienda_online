# 📖 Narrativa: Sistema de Tienda Online

## 🎯 La Historia

Imagina que eres dueño de una **tienda de ropa** y quieres vender tus productos por internet. Necesitas un sistema que te permita:

1. **Mostrar tus productos** a los clientes
2. **Permitir que los clientes compren** productos
3. **Gestionar el inventario** (saber cuántos productos tienes)
4. **Registrar las ventas** que haces

---

## 👥 Los Personajes

### 1. El Cliente (Usuario Final)
- **¿Quién es?** Una persona que quiere comprar ropa
- **¿Qué necesita?**
  - Ver los productos disponibles
  - Agregar productos a un carrito de compras
  - Hacer una compra (pedido)
  - Ver sus pedidos anteriores

### 2. El Administrador (Dueño de la Tienda)
- **¿Quién es?** Tú, el dueño de la tienda
- **¿Qué necesita?**
  - Agregar nuevos productos
  - Editar productos existentes
  - Ver cuántos productos hay en stock
  - Ver las ventas realizadas

---

## 🎬 La Historia Completa

### Escena 1: El Cliente Entra a la Tienda

**Personaje:** Cliente  
**Acción:** Abre el navegador y va a tu tienda online

```
Cliente → Abre navegador → Ve la página principal
```

**Lo que ve:**
- Un menú con opciones: "Inicio", "Productos", "Carrito"
- Una lista de productos con fotos, nombres y precios
- Botones que dicen "Agregar al carrito"

---

### Escena 2: El Cliente Explora Productos

**Personaje:** Cliente  
**Acción:** Hace clic en "Productos"

**Lo que pasa:**
1. El sistema busca todos los productos en la base de datos
2. Muestra los productos en la pantalla
3. El cliente puede ver:
   - Foto del producto
   - Nombre
   - Precio
   - Talla disponible
   - Cantidad en stock

**Ejemplo de lo que ve:**
```
┌─────────────────────────┐
│  👕 Camiseta Azul       │
│  💰 $25.00              │
│  📏 Tallas: S, M, L     │
│  📦 Stock: 10 unidades  │
│  [Agregar al carrito]   │
└─────────────────────────┘
```

---

### Escena 3: El Cliente Agrega Productos al Carrito

**Personaje:** Cliente  
**Acción:** Hace clic en "Agregar al carrito" de varios productos

**Lo que pasa:**
1. El cliente selecciona un producto
2. Elige la talla y cantidad
3. Hace clic en "Agregar al carrito"
4. El producto se guarda en el carrito (temporalmente)
5. El cliente puede seguir comprando o ir al carrito

**Ejemplo:**
```
Cliente agrega:
- 2 camisetas azules (talla M) = $50
- 1 pantalón negro (talla 32) = $40
─────────────────────────────
Total en carrito: $90
```

---

### Escena 4: El Cliente Hace el Pedido

**Personaje:** Cliente  
**Acción:** Va al carrito y hace clic en "Comprar"

**Lo que pasa:**
1. El cliente revisa su carrito
2. Ingresa sus datos:
   - Nombre
   - Dirección
   - Teléfono
   - Email
3. Hace clic en "Confirmar Compra"
4. El sistema:
   - Guarda el pedido en la base de datos
   - Reduce el stock de los productos comprados
   - Muestra un mensaje: "¡Pedido realizado con éxito!"

**Ejemplo de pedido guardado:**
```
Pedido #001
Cliente: Juan Pérez
Productos:
  - 2x Camiseta Azul (M) = $50
  - 1x Pantalón Negro (32) = $40
Total: $90
Estado: Pendiente
```

---

### Escena 5: El Administrador Ve las Ventas

**Personaje:** Administrador  
**Acción:** Entra al panel de administración

**Lo que ve:**
- Lista de todos los pedidos
- Información de cada pedido:
  - Número de pedido
  - Cliente
  - Productos comprados
  - Total pagado
  - Fecha
  - Estado (Pendiente, Enviado, Entregado)

**Ejemplo:**
```
┌─────────────────────────────────────┐
│  Pedido #001                        │
│  Cliente: Juan Pérez                │
│  Fecha: 15/01/2024                  │
│  Total: $90                          │
│  Estado: ⏳ Pendiente               │
│  [Ver Detalles] [Marcar Enviado]    │
└─────────────────────────────────────┘
```

---

### Escena 6: El Administrador Gestiona Productos

**Personaje:** Administrador  
**Acción:** Agrega un nuevo producto

**Lo que hace:**
1. Va a "Gestionar Productos"
2. Hace clic en "Agregar Producto"
3. Llena un formulario:
   - Nombre: "Camiseta Roja"
   - Descripción: "Camiseta de algodón 100%"
   - Precio: $30
   - Tallas disponibles: S, M, L
   - Stock por talla:
     - S: 5 unidades
     - M: 10 unidades
     - L: 8 unidades
   - Sube una foto
4. Hace clic en "Guardar"
5. El producto aparece en la tienda

---

## 📊 Flujo Completo de la Aplicación

```
┌─────────────────────────────────────────────────┐
│           INICIO DE LA APLICACIÓN               │
└─────────────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
    👤 CLIENTE            👨‍💼 ADMIN
        │                       │
        ↓                       ↓
┌───────────────┐      ┌───────────────┐
│ Ver Productos │      │ Gestionar     │
│ Agregar Carrito│      │ Productos     │
│ Hacer Pedido  │      │ Ver Ventas    │
└───────────────┘      └───────────────┘
        │                       │
        └───────────┬───────────┘
                    │
        ┌───────────┴───────────┐
        │    BASE DE DATOS       │
        │  - Productos           │
        │  - Pedidos             │
        │  - Clientes            │
        └───────────────────────┘
```

---

## 🎯 Funcionalidades Principales

### Para el Cliente:
1. ✅ Ver catálogo de productos
2. ✅ Buscar productos
3. ✅ Ver detalles de un producto
4. ✅ Agregar productos al carrito
5. ✅ Ver el carrito
6. ✅ Realizar un pedido
7. ✅ Ver el estado de sus pedidos

### Para el Administrador:
1. ✅ Ver todos los productos
2. ✅ Agregar nuevo producto
3. ✅ Editar producto existente
4. ✅ Eliminar producto
5. ✅ Ver todos los pedidos
6. ✅ Cambiar estado de pedidos
7. ✅ Ver estadísticas de ventas

---

## 💾 Información que Necesitamos Guardar

### 1. Productos
- ID (número único)
- Nombre
- Descripción
- Precio
- Tallas disponibles
- Stock por talla
- Foto/Imagen

### 2. Pedidos
- ID (número único)
- Fecha
- Cliente (nombre, dirección, teléfono, email)
- Productos comprados (lista)
- Total a pagar
- Estado (Pendiente, Enviado, Entregado)

### 3. Carrito (temporal)
- Productos seleccionados
- Cantidad de cada producto
- Talla seleccionada

---

## 🎨 Cómo se Verá la Aplicación

### Página Principal (Cliente)
```
┌─────────────────────────────────────────┐
│  🏪 MI TIENDA DE ROPA                  │
│  [Inicio] [Productos] [Carrito (2)]   │
├─────────────────────────────────────────┤
│                                         │
│  ┌──────┐  ┌──────┐  ┌──────┐        │
│  │ 👕   │  │ 👖   │  │ 👔   │        │
│  │ $25  │  │ $40  │  │ $50  │        │
│  │[Agregar]│[Agregar]│[Agregar]│      │
│  └──────┘  └──────┘  └──────┘        │
│                                         │
└─────────────────────────────────────────┘
```

### Panel de Administración
```
┌─────────────────────────────────────────┐
│  👨‍💼 PANEL DE ADMINISTRACIÓN          │
│  [Productos] [Pedidos] [Estadísticas] │
├─────────────────────────────────────────┤
│                                         │
│  Productos:                            │
│  [➕ Agregar Producto]                 │
│                                         │
│  ┌─────────────────────────────────┐  │
│  │ Camiseta Azul    $25  [Editar] │  │
│  │ Camiseta Roja    $30  [Editar] │  │
│  │ Pantalón Negro   $40  [Editar] │  │
│  └─────────────────────────────────┘  │  │
│                                         │
└─────────────────────────────────────────┘
```

---

## ✅ Resumen

**¿Qué vamos a construir?**
Una tienda online completa donde:
- Los clientes pueden ver y comprar productos
- El administrador puede gestionar productos y ver ventas
- Todo se guarda en una base de datos

**¿Qué tecnologías usaremos?**
- **Frontend (Lo que ve el usuario):** React.js
- **Backend (La lógica):** Node.js
- **Base de Datos:** MySQL (usando MySQL Workbench)

**¿Qué diseño usaremos?**
- Arquitectura en Capas (Frontend, Backend, Base de Datos)
- Patrón MVC (Model, View, Controller)
- Patrón Repository (para acceder a la base de datos)

---

**¡Ahora estamos listos para diseñar y construir nuestra tienda!** 🚀

