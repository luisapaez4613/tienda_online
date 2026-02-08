/**
 * Cart.jsx - Página del carrito de compras
 * Muestra la lista de ítems (CartItem), el total, y un botón "Realizar Pedido".
 * Al hacer clic, se muestra un formulario con nombre, email, teléfono y dirección.
 * Al enviar, se crea el pedido en la API, se vacía el carrito y se redirige a Inicio.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';
import { orderService } from '../services/orderService';

function Cart({ cart, removeFromCart, clearCart }) {
    const navigate = useNavigate();
    const [customerData, setCustomerData] = useState({
        name: '',
        email: '',
        phone: '',
        address: ''
    });
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);

    /** Calcular el total del carrito: suma de (precio × cantidad) de cada ítem */
    const calculateTotal = () => {
        return cart.reduce((total, item) => {
            return total + (item.price * item.selectedQuantity);
        }, 0);
    };

    /** Actualizar un campo del formulario de datos del cliente */
    const handleInputChange = (e) => {
        setCustomerData({
            ...customerData,
            [e.target.name]: e.target.value
        });
    };

    /**
     * Enviar el pedido: arma orderData (cliente + items), llama a orderService.create,
     * muestra éxito, vacía el carrito y redirige a /. En error, muestra alert con el mensaje.
     */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const orderData = {
                customer_name: customerData.name,
                customer_email: customerData.email,
                customer_phone: customerData.phone,
                customer_address: customerData.address,
                items: cart.map(item => ({
                    product_id: item.id,
                    size: item.selectedSize,
                    quantity: item.selectedQuantity
                }))
            };

            const order = await orderService.create(orderData);
            alert(`¡Pedido realizado con éxito! Número de pedido: #${order.id}`);
            clearCart();
            navigate('/');
        } catch (error) {
            alert(`Error al realizar el pedido: ${error.response?.data?.error || error.message}`);
        } finally {
            setLoading(false);
        }
    };

    // Si el carrito está vacío, mostrar mensaje
    if (cart.length === 0) {
        return (
            <div style={{ padding: '20px', textAlign: 'center' }}>
                <h2>Tu carrito está vacío</h2>
                <p>Agrega algunos productos para comenzar a comprar</p>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h1>🛒 Mi Carrito</h1>
            <div>
                {cart.map((item, index) => (
                    <CartItem
                        key={index}
                        item={item}
                        onRemove={removeFromCart}
                    />
                ))}
            </div>
            <div style={{
                borderTop: '2px solid #ddd',
                paddingTop: '20px',
                marginTop: '20px'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: 'bold' }}>
                    <span>Total:</span>
                    <span>${calculateTotal().toFixed(2)}</span>
                </div>
            </div>
            {/* Botón "Realizar Pedido" o formulario de datos del cliente */}
            {!showForm ? (
                <button
                    onClick={() => setShowForm(true)}
                    style={{
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        padding: '15px 30px',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontSize: '18px',
                        marginTop: '20px',
                        width: '100%'
                    }}
                >
                    Realizar Pedido
                </button>
            ) : (
                <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
                    <h2>Completar Pedido</h2>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Nombre:</label>
                        <input
                            type="text"
                            name="name"
                            value={customerData.name}
                            onChange={handleInputChange}
                            required
                            style={{ width: '100%', padding: '8px', fontSize: '16px' }}
                        />
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
                        <input
                            type="email"
                            name="email"
                            value={customerData.email}
                            onChange={handleInputChange}
                            required
                            style={{ width: '100%', padding: '8px', fontSize: '16px' }}
                        />
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Teléfono:</label>
                        <input
                            type="tel"
                            name="phone"
                            value={customerData.phone}
                            onChange={handleInputChange}
                            style={{ width: '100%', padding: '8px', fontSize: '16px' }}
                        />
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Dirección:</label>
                        <textarea
                            name="address"
                            value={customerData.address}
                            onChange={handleInputChange}
                            required
                            rows="3"
                            style={{ width: '100%', padding: '8px', fontSize: '16px' }}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            type="button"
                            onClick={() => setShowForm(false)}
                            style={{
                                backgroundColor: '#6c757d',
                                color: 'white',
                                border: 'none',
                                padding: '12px 24px',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                flex: 1
                            }}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                backgroundColor: '#28a745',
                                color: 'white',
                                border: 'none',
                                padding: '12px 24px',
                                borderRadius: '5px',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                flex: 1
                            }}
                        >
                            {loading ? 'Procesando...' : 'Confirmar Compra'}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}

export default Cart;

