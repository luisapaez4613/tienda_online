/**
 * ProductCard.jsx - Tarjeta de un producto en catálogo
 * Muestra imagen, nombre, descripción, precio y stock por talla.
 * Permite elegir talla (S, M, L) y cantidad, y agregar al carrito.
 * Si no hay stock en ninguna talla, muestra "Sin stock disponible".
 */

import React, { useState } from 'react';

function ProductCard({ product, onAddToCart }) {
    const [size, setSize] = useState('M');
    const [quantity, setQuantity] = useState(1);

    // Construir lista de tallas que tienen stock
    const availableSizes = [];
    if (product.stock_s > 0) availableSizes.push('S');
    if (product.stock_m > 0) availableSizes.push('M');
    if (product.stock_l > 0) availableSizes.push('L');

    const handleAddToCart = () => {
        const stock = size === 'S' ? product.stock_s : size === 'M' ? product.stock_m : product.stock_l;
        if (quantity > stock) {
            alert(`Solo hay ${stock} unidades disponibles en talla ${size}`);
            return;
        }
        onAddToCart({
            ...product,
            selectedSize: size,
            selectedQuantity: quantity
        });
    };

    return (
        <div style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '20px',
            margin: '10px',
            width: '280px',
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
            {/* Zona de imagen: usa product.image o un ícono por defecto */}
            <div style={{ height: '200px', backgroundColor: '#f5f5f5', marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {product.image ? (
                    <img src={product.image} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%' }} />
                ) : (
                    <span style={{ fontSize: '48px' }}>👕</span>
                )}
            </div>
            <h3 style={{ margin: '10px 0' }}>{product.name}</h3>
            <p style={{ color: '#666', fontSize: '14px', margin: '10px 0' }}>{product.description}</p>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: 'green', margin: '15px 0' }}>
                ${product.price}
            </p>
            <div style={{ margin: '15px 0' }}>
                <p style={{ fontSize: '12px', color: '#666' }}>
                    Stock: S({product.stock_s}) M({product.stock_m}) L({product.stock_l})
                </p>
            </div>
            {/* Selector de talla, cantidad y botón; o mensaje si no hay stock */}
            {availableSizes.length > 0 ? (
                <>
                    <div style={{ margin: '10px 0' }}>
                        <label style={{ marginRight: '10px' }}>Talla:</label>
                        <select value={size} onChange={(e) => setSize(e.target.value)} style={{ padding: '5px' }}>
                            {availableSizes.map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>
                    <div style={{ margin: '10px 0' }}>
                        <label style={{ marginRight: '10px' }}>Cantidad:</label>
                        <input
                            type="number"
                            min="1"
                            max={size === 'S' ? product.stock_s : size === 'M' ? product.stock_m : product.stock_l}
                            value={quantity}
                            onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                            style={{ width: '60px', padding: '5px' }}
                        />
                    </div>
                    <button
                        onClick={handleAddToCart}
                        style={{
                            backgroundColor: '#007bff',
                            color: 'white',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            marginTop: '10px',
                            width: '100%'
                        }}
                    >
                        Agregar al Carrito
                    </button>
                </>
            ) : (
                <p style={{ color: 'red' }}>Sin stock disponible</p>
            )}
        </div>
    );
}

export default ProductCard;

