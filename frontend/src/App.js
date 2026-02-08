/**
 * App.js - Componente raíz de la aplicación
 * Configura el enrutamiento (React Router), el estado del carrito y las funciones
 * para agregar, quitar y vaciar productos. El carrito se persiste en localStorage.
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Admin from './pages/Admin';
import './App.css';

function App() {
  // Estado del carrito: array de productos con selectedSize y selectedQuantity
  const [cart, setCart] = useState([]);

  // Al cargar la app, recuperar el carrito guardado en localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Cada vez que cambie el carrito, guardarlo en localStorage para que persista al recargar
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  /** Agregar un producto al carrito (el producto ya incluye selectedSize y selectedQuantity) */
  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} agregado al carrito!`);
  };

  /** Quitar un ítem del carrito. Si hay varios con mismo id y talla, se elimina solo el primero */
  const removeFromCart = (itemToRemove) => {
    setCart(cart.filter((item, index) => {
      const isMatch = item.id === itemToRemove.id && item.selectedSize === itemToRemove.selectedSize;
      const firstMatchIndex = cart.findIndex(i =>
        i.id === itemToRemove.id && i.selectedSize === itemToRemove.selectedSize
      );
      return !isMatch || index !== firstMatchIndex;
    }));
  };

  /** Vaciar el carrito y borrarlo de localStorage */
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  return (
    <Router>
      <div className="App">
        <Header cartCount={cart.length} />
        <Routes>
          <Route path="/" element={<Home cart={cart} addToCart={addToCart} />} />
          <Route path="/products" element={<Products cart={cart} addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} clearCart={clearCart} />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

