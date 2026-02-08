/**
 * Products.jsx - Página de catálogo de productos
 * Carga todos los productos desde la API y los muestra en tarjetas (ProductCard).
 * Permite agregar al carrito desde cada tarjeta.
 */

import React, { useState, useEffect } from 'react';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';

function Products({ cart, addToCart }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Al montar, cargar todos los productos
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

    if (loading) {
        return <div style={{ padding: '20px', textAlign: 'center' }}>Cargando productos...</div>;
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>Productos Disponibles</h1>
            <p style={{ color: '#666' }}>Total: {products.length} productos</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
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

