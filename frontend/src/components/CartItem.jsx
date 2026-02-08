/**
 * CartItem.jsx - Línea de un ítem en el carrito
 * Muestra nombre, talla, cantidad, subtotal (precio × cantidad) y botón para eliminar.
 * Recibe onRemove para quitar el ítem; onUpdateQuantity está en props por si se usa en el futuro.
 */

import React from 'react';

function CartItem({ item, onRemove, onUpdateQuantity }) {
    return (
        <div style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            margin: '10px 0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            <div style={{ flex: 1 }}>
                <h4 style={{ margin: '0 0 5px 0' }}>{item.name}</h4>
                <p style={{ margin: '5px 0', color: '#666' }}>
                    Talla: {item.selectedSize} | Cantidad: {item.selectedQuantity}
                </p>
                <p style={{ margin: '5px 0', fontWeight: 'bold' }}>
                    ${(item.price * item.selectedQuantity).toFixed(2)}
                </p>
            </div>
            <div>
                <button
                    onClick={() => onRemove(item)}
                    style={{
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        padding: '8px 15px',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    Eliminar
                </button>
            </div>
        </div>
    );
}

export default CartItem;

