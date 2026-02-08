/**
 * Home.jsx - Página de inicio
 * Muestra una bienvenida, los primeros 6 productos del catálogo (desde la API)
 * y un enlace para ver todos los productos en /products.
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';

function Home({ cart, addToCart }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Al montar el componente, cargar los productos y quedarse solo con los 6 primeros
    useEffect(() => {
        async function fetchProducts() {
            try {
                const data = await productService.getAll();
                setProducts(data.slice(0, 6));
            } catch (error) {
                console.error('Error cargando productos:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchProducts();
    }, []);

    if (loading) {
        return <div style={{ padding: '20px', textAlign: 'center' }}>Cargando productos...</div>;
    }

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h2>¡Bienvenido a nuestra tienda!</h2>
                <p style={{ fontSize: '18px', color: '#666' }}>
                    Descubre nuestra colección de ropa de alta calidad
                </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                {products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={addToCart}
                    />
                ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <Link to="/products" style={{
                    backgroundColor: '#007bff',
                    color: 'white',
                    padding: '12px 30px',
                    borderRadius: '5px',
                    textDecoration: 'none',
                    display: 'inline-block'
                }}>
                    Ver Todos los Productos
                </Link>
            </div>
        </div>
    );
}

export default Home;

