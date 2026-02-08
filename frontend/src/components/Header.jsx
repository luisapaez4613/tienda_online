/**
 * Header.jsx - Cabecera de la aplicación
 * Muestra el nombre de la tienda y enlaces de navegación: Inicio, Productos, Carrito (con cantidad) y Admin.
 */

import React from 'react';
import { Link } from 'react-router-dom';

function Header({ cartCount }) {
    return (
        <header style={{
            backgroundColor: '#333',
            color: 'white',
            padding: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
                <h1 style={{ margin: 0 }}>🏪 Mi Tienda de Ropa</h1>
            </Link>
            <nav style={{ display: 'flex', gap: '20px' }}>
                <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Inicio</Link>
                <Link to="/products" style={{ color: 'white', textDecoration: 'none' }}>Productos</Link>
                <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>
                    🛒 Carrito ({cartCount})
                </Link>
                <Link to="/admin" style={{ color: 'white', textDecoration: 'none' }}>Admin</Link>
            </nav>
        </header>
    );
}

export default Header;

