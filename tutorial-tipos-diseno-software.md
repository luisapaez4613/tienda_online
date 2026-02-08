# Tipos de Diseños en Software

## 🎨 Introducción

Este documento muestra los diferentes tipos de diseños en software usando dibujos y analogías simples. Es como aprender los diferentes estilos de construir casas antes de construir la tuya.

---

## 1. Arquitectura Monolítica

### 🏠 Analogía: Una Casa Grande

Imagina que toda tu aplicación es como **una casa grande** donde todo está junto:
- La cocina, el baño, el dormitorio, el garaje... todo en un solo edificio.

```
┌─────────────────────────────────┐
│                                 │
│      🏠 CASA COMPLETA          │
│                                 │
│  ┌──────┐  ┌──────┐  ┌──────┐ │
│  │ 🖥️ UI│  │ ⚙️ Lógica│  │ 💾 BD │ │
│  └──────┘  └──────┘  └──────┘ │
│                                 │
│  Todo en un solo lugar          │
│                                 │
└─────────────────────────────────┘
```

**Ventajas:**
- ✅ Fácil de construir (todo junto)
- ✅ Fácil de entender (un solo lugar)

**Desventajas:**
- ❌ Si se rompe algo, afecta todo
- ❌ Difícil de hacer más grande

**Cuándo usar:** Para aplicaciones pequeñas o medianas, como una tienda pequeña.

---

## 2. Arquitectura en Capas

### 🏢 Analogía: Un Edificio con Pisos

Imagina que tu aplicación es como **un edificio de 3 pisos**:
- **Piso 3 (Arriba):** Lo que ve el usuario (React.js - Frontend)
- **Piso 2 (Medio):** La lógica del negocio (Node.js - Backend)
- **Piso 1 (Abajo):** Los datos guardados (Base de Datos)

```
┌─────────────────────────────┐
│  🖥️ PISO 3: PRESENTACIÓN   │  ← Lo que VES (React)
│  (Interfaz de Usuario)      │
├─────────────────────────────┤
│  ⚙️ PISO 2: LÓGICA          │  ← Lo que PIENSA (Node.js)
│  (Reglas de Negocio)        │
├─────────────────────────────┤
│  💾 PISO 1: DATOS           │  ← Lo que GUARDA (MySQL)
│  (Base de Datos)            │
└─────────────────────────────┘
```

**Cómo funciona:**
1. El usuario ve algo en el Piso 3 (React)
2. El Piso 3 pide información al Piso 2 (Node.js)
3. El Piso 2 busca en el Piso 1 (Base de Datos)
4. La información sube de vuelta: Piso 1 → Piso 2 → Piso 3

**Ventajas:**
- ✅ Cada piso tiene su trabajo
- ✅ Fácil de entender
- ✅ Si cambias un piso, no afecta los otros

**Cuándo usar:** Para la mayoría de aplicaciones web, como nuestra tienda.

---

## 3. Arquitectura de Microservicios

### 🏘️ Analogía: Un Vecindario

Imagina que tu aplicación es como **un vecindario** donde cada casa es un servicio independiente:
- Casa 1: Servicio de Usuarios
- Casa 2: Servicio de Productos
- Casa 3: Servicio de Pedidos
- Cada casa tiene su propia puerta (API) y su propio garaje (Base de Datos)

```
    ┌──────────┐    ┌──────────┐    ┌──────────┐
    │  🏠 Casa │    │  🏠 Casa │    │  🏠 Casa │
    │ Usuarios │    │Productos│    │ Pedidos  │
    │          │    │          │    │          │
    │  [API]   │    │  [API]   │    │  [API]   │
    │  [BD]    │    │  [BD]    │    │  [BD]    │
    └──────────┘    └──────────┘    └──────────┘
         │               │               │
         └───────────────┴───────────────┘
                    │
            ┌────────┴────────┐
            │   🚪 PUERTA     │
            │   PRINCIPAL     │
            │  (API Gateway)  │
            └─────────────────┘
```

**Ventajas:**
- ✅ Si una casa se rompe, las otras siguen funcionando
- ✅ Cada casa puede crecer independientemente

**Desventajas:**
- ❌ Más complejo de construir
- ❌ Necesitas más recursos

**Cuándo usar:** Para aplicaciones muy grandes, como Amazon o Netflix.

---

## 4. Patrón MVC (Model-View-Controller)

### 🎭 Analogía: Un Teatro

Imagina que tu aplicación es como **un teatro**:

- **Model (Modelo):** Los actores y el guion (los datos y las reglas)
- **View (Vista):** El escenario y decorados (lo que ve el público)
- **Controller (Controlador):** El director (coordina todo)

```
        👤 Usuario (Público)
            │
            ↓
    ┌───────────────┐
    │  🎬 DIRECTOR   │  ← Controller
    │ (Controlador)  │     Coordina todo
    └───────────────┘
         ↙     ↘
    ┌──────┐  ┌──────┐
    │ 🎭   │  │ 📜   │
    │Vista │  │Modelo│  ← View (lo que ves)
    │      │  │      │     Model (los datos)
    └──────┘  └──────┘
```

**Cómo funciona:**
1. El usuario (público) quiere ver algo
2. El director (Controller) decide qué hacer
3. El director le dice al modelo (Model) que busque datos
4. El director le dice a la vista (View) que muestre los datos
5. El usuario ve el resultado

**Ventajas:**
- ✅ Cada parte tiene su trabajo claro
- ✅ Fácil de mantener
- ✅ Fácil de probar

**Cuándo usar:** Para casi todas las aplicaciones web.

---

## 5. Patrón Repository

### 📚 Analogía: Una Biblioteca

Imagina que tu aplicación es como **una biblioteca**:

- **Repository (Bibliotecario):** Es quien sabe dónde están los libros y cómo buscarlos
- **Service (Usuario):** Es quien pide los libros, pero no sabe dónde están guardados

```
    👤 Usuario (Service)
        │
        │ "Quiero el libro X"
        ↓
    ┌──────────────┐
    │ 📚 BIBLIOTECARIO │  ← Repository
    │  (Repository)    │     Sabe dónde están los datos
    └──────────────┘
        │
        │ Busca en los estantes
        ↓
    ┌──────────────┐
    │ 📖 ESTANTES   │  ← Base de Datos
    │  (Base Datos)  │     Donde están guardados
    └──────────────┘
```

**Ventajas:**
- ✅ El usuario no necesita saber dónde están los datos
- ✅ Si cambias de biblioteca (base de datos), solo cambias el bibliotecario

**Cuándo usar:** Siempre que trabajes con bases de datos.

---

## 📝 Resumen Visual

```
┌─────────────────────────────────────────┐
│  TIPO DE DISEÑO    │  ANALOGÍA          │
├─────────────────────────────────────────┤
│  Monolítica        │  🏠 Casa Grande    │
│  En Capas          │  🏢 Edificio       │
│  Microservicios    │  🏘️ Vecindario     │
│  MVC               │  🎭 Teatro         │
│  Repository        │  📚 Biblioteca      │
└─────────────────────────────────────────┘
```

---

**Para nuestra tienda usaremos: Arquitectura en Capas + MVC + Repository**

Es la combinación perfecta para aprender y construir algo funcional. 🚀

