/**
 * Admin.jsx - Panel de administración
 * Gestiona productos (crear, editar, eliminar) y pedidos (listar, cambiar estado).
 * Tabs: Productos y Pedidos. Los datos se cargan desde la API al cambiar de pestaña.
 */

import React, { useState, useEffect } from 'react';
import { productService } from '../services/productService';
import { orderService } from '../services/orderService';

function Admin() {
    const [activeTab, setActiveTab] = useState('products');
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showProductForm, setShowProductForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [productForm, setProductForm] = useState({
        name: '',
        description: '',
        price: '',
        image: '',
        stock_s: 0,
        stock_m: 0,
        stock_l: 0
    });

    // Al montar o cambiar de pestaña, cargar productos o pedidos según activeTab
    useEffect(() => {
        loadData();
    }, [activeTab]);

    /** Cargar productos o pedidos desde la API según la pestaña activa */
    const loadData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'products') {
                const data = await productService.getAll();
                setProducts(data);
            } else if (activeTab === 'orders') {
                const data = await orderService.getAll();
                setOrders(data);
            }
        } catch (error) {
            console.error('Error cargando datos:', error);
        } finally {
            setLoading(false);
        }
    };

    /** Actualizar un campo del formulario de producto (nombre, precio, stock, etc.) */
    const handleProductInputChange = (e) => {
        setProductForm({
            ...productForm,
            [e.target.name]: e.target.value
        });
    };

    /** Crear un nuevo producto: llama a productService.create, resetea el form y recarga la lista */
    const handleCreateProduct = async (e) => {
        e.preventDefault();
        try {
            await productService.create({
                ...productForm,
                price: parseFloat(productForm.price),
                stock_s: parseInt(productForm.stock_s),
                stock_m: parseInt(productForm.stock_m),
                stock_l: parseInt(productForm.stock_l)
            });
            alert('Producto creado con éxito');
            setShowProductForm(false);
            setProductForm({
                name: '',
                description: '',
                price: '',
                image: '',
                stock_s: 0,
                stock_m: 0,
                stock_l: 0
            });
            loadData();
        } catch (error) {
            alert(`Error: ${error.response?.data?.error || error.message}`);
        }
    };

    /** Cargar un producto en el formulario para editarlo */
    const handleEditProduct = (product) => {
        setEditingProduct(product);
        setProductForm({
            name: product.name,
            description: product.description || '',
            price: product.price,
            image: product.image || '',
            stock_s: product.stock_s,
            stock_m: product.stock_m,
            stock_l: product.stock_l
        });
        setShowProductForm(true);
    };

    const handleUpdateProduct = async (e) => {
        e.preventDefault();
        try {
            await productService.update(editingProduct.id, {
                ...productForm,
                price: parseFloat(productForm.price),
                stock_s: parseInt(productForm.stock_s),
                stock_m: parseInt(productForm.stock_m),
                stock_l: parseInt(productForm.stock_l)
            });
            alert('Producto actualizado con éxito');
            setShowProductForm(false);
            setEditingProduct(null);
            setProductForm({
                name: '',
                description: '',
                price: '',
                image: '',
                stock_s: 0,
                stock_m: 0,
                stock_l: 0
            });
            loadData();
        } catch (error) {
            alert(`Error: ${error.response?.data?.error || error.message}`);
        }
    };

    /** Eliminar un producto (con confirmación). Recarga la lista tras el éxito. */
    const handleDeleteProduct = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este producto?')) {
            try {
                await productService.delete(id);
                alert('Producto eliminado con éxito');
                loadData();
            } catch (error) {
                alert(`Error: ${error.response?.data?.error || error.message}`);
            }
        }
    };

    /** Cambiar el estado de un pedido (shipped, delivered). Recarga la lista de pedidos. */
    const handleUpdateOrderStatus = async (orderId, newStatus) => {
        try {
            await orderService.updateStatus(orderId, newStatus);
            alert('Estado del pedido actualizado');
            loadData();
        } catch (error) {
            alert(`Error: ${error.response?.data?.error || error.message}`);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return '#ffc107';
            case 'shipped': return '#17a2b8';
            case 'delivered': return '#28a745';
            default: return '#6c757d';
        }
    };

    /** Devuelve el texto en español del estado (pending→Pendiente, shipped→Enviado, etc.) */
    const getStatusText = (status) => {
        switch (status) {
            case 'pending': return 'Pendiente';
            case 'shipped': return 'Enviado';
            case 'delivered': return 'Entregado';
            default: return status;
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>👨‍💼 Panel de Administración</h1>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <button
                    onClick={() => setActiveTab('products')}
                    style={{
                        backgroundColor: activeTab === 'products' ? '#007bff' : '#6c757d',
                        color: 'white',
                        border: 'none',
                        padding: '10px 20px',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    Productos
                </button>
                <button
                    onClick={() => setActiveTab('orders')}
                    style={{
                        backgroundColor: activeTab === 'orders' ? '#007bff' : '#6c757d',
                        color: 'white',
                        border: 'none',
                        padding: '10px 20px',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    Pedidos
                </button>
            </div>

            {activeTab === 'products' && (
                <div>
                    <div style={{ marginBottom: '20px' }}>
                        <button
                            onClick={() => {
                                setShowProductForm(true);
                                setEditingProduct(null);
                                setProductForm({
                                    name: '',
                                    description: '',
                                    price: '',
                                    image: '',
                                    stock_s: 0,
                                    stock_m: 0,
                                    stock_l: 0
                                });
                            }}
                            style={{
                                backgroundColor: '#28a745',
                                color: 'white',
                                border: 'none',
                                padding: '10px 20px',
                                borderRadius: '5px',
                                cursor: 'pointer'
                            }}
                        >
                            ➕ Agregar Nuevo Producto
                        </button>
                    </div>

                    {showProductForm && (
                        <form onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct} style={{
                            border: '1px solid #ddd',
                            padding: '20px',
                            borderRadius: '8px',
                            marginBottom: '20px'
                        }}>
                            <h3>{editingProduct ? 'Editar Producto' : 'Nuevo Producto'}</h3>
                            <div style={{ marginBottom: '10px' }}>
                                <label>Nombre:</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={productForm.name}
                                    onChange={handleProductInputChange}
                                    required
                                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                                />
                            </div>
                            <div style={{ marginBottom: '10px' }}>
                                <label>Descripción:</label>
                                <textarea
                                    name="description"
                                    value={productForm.description}
                                    onChange={handleProductInputChange}
                                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                                />
                            </div>
                            <div style={{ marginBottom: '10px' }}>
                                <label>Precio:</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    name="price"
                                    value={productForm.price}
                                    onChange={handleProductInputChange}
                                    required
                                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                                />
                            </div>
                            <div style={{ marginBottom: '10px' }}>
                                <label>Imagen (URL):</label>
                                <input
                                    type="text"
                                    name="image"
                                    value={productForm.image}
                                    onChange={handleProductInputChange}
                                    style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                                <div style={{ flex: 1 }}>
                                    <label>Stock S:</label>
                                    <input
                                        type="number"
                                        name="stock_s"
                                        value={productForm.stock_s}
                                        onChange={handleProductInputChange}
                                        style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label>Stock M:</label>
                                    <input
                                        type="number"
                                        name="stock_m"
                                        value={productForm.stock_m}
                                        onChange={handleProductInputChange}
                                        style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label>Stock L:</label>
                                    <input
                                        type="number"
                                        name="stock_l"
                                        value={productForm.stock_l}
                                        onChange={handleProductInputChange}
                                        style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                                    />
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button type="submit" style={{
                                    backgroundColor: '#007bff',
                                    color: 'white',
                                    border: 'none',
                                    padding: '10px 20px',
                                    borderRadius: '5px',
                                    cursor: 'pointer'
                                }}>
                                    {editingProduct ? 'Actualizar' : 'Crear'}
                                </button>
                                <button type="button" onClick={() => {
                                    setShowProductForm(false);
                                    setEditingProduct(null);
                                }} style={{
                                    backgroundColor: '#6c757d',
                                    color: 'white',
                                    border: 'none',
                                    padding: '10px 20px',
                                    borderRadius: '5px',
                                    cursor: 'pointer'
                                }}>
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    )}

                    {loading ? (
                        <div>Cargando productos...</div>
                    ) : (
                        <div>
                            {products.map(product => (
                                <div key={product.id} style={{
                                    border: '1px solid #ddd',
                                    padding: '15px',
                                    borderRadius: '8px',
                                    marginBottom: '10px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <div>
                                        <h4 style={{ margin: '0 0 5px 0' }}>{product.name}</h4>
                                        <p style={{ margin: '5px 0', color: '#666' }}>{product.description}</p>
                                        <p style={{ margin: '5px 0', fontWeight: 'bold' }}>${product.price}</p>
                                        <p style={{ margin: '5px 0', fontSize: '14px' }}>
                                            Stock: S({product.stock_s}) M({product.stock_m}) L({product.stock_l})
                                        </p>
                                    </div>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button
                                            onClick={() => handleEditProduct(product)}
                                            style={{
                                                backgroundColor: '#ffc107',
                                                color: 'black',
                                                border: 'none',
                                                padding: '8px 15px',
                                                borderRadius: '5px',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            onClick={() => handleDeleteProduct(product.id)}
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
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Sección Pedidos: listado con datos del cliente, total, estado y botones Marcar Enviado/Entregado */}
            {activeTab === 'orders' && (
                <div>
                    {loading ? (
                        <div>Cargando pedidos...</div>
                    ) : (
                        <div>
                            {orders.map(order => (
                                <div key={order.id} style={{
                                    border: '1px solid #ddd',
                                    padding: '15px',
                                    borderRadius: '8px',
                                    marginBottom: '10px'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                        <div>
                                            <h4 style={{ margin: '0 0 5px 0' }}>Pedido #{order.id}</h4>
                                            <p style={{ margin: '5px 0' }}><strong>Cliente:</strong> {order.customer_name}</p>
                                            <p style={{ margin: '5px 0' }}><strong>Email:</strong> {order.customer_email}</p>
                                            <p style={{ margin: '5px 0' }}><strong>Teléfono:</strong> {order.customer_phone || 'N/A'}</p>
                                            <p style={{ margin: '5px 0' }}><strong>Dirección:</strong> {order.customer_address}</p>
                                            <p style={{ margin: '5px 0' }}><strong>Total:</strong> ${order.total}</p>
                                            <p style={{ margin: '5px 0' }}><strong>Fecha:</strong> {new Date(order.created_at).toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <div style={{
                                                backgroundColor: getStatusColor(order.status),
                                                color: 'white',
                                                padding: '5px 15px',
                                                borderRadius: '5px',
                                                marginBottom: '10px',
                                                textAlign: 'center'
                                            }}>
                                                {getStatusText(order.status)}
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                                {order.status !== 'shipped' && (
                                                    <button
                                                        onClick={() => handleUpdateOrderStatus(order.id, 'shipped')}
                                                        style={{
                                                            backgroundColor: '#17a2b8',
                                                            color: 'white',
                                                            border: 'none',
                                                            padding: '5px 10px',
                                                            borderRadius: '5px',
                                                            cursor: 'pointer',
                                                            fontSize: '12px'
                                                        }}
                                                    >
                                                        Marcar Enviado
                                                    </button>
                                                )}
                                                {order.status !== 'delivered' && (
                                                    <button
                                                        onClick={() => handleUpdateOrderStatus(order.id, 'delivered')}
                                                        style={{
                                                            backgroundColor: '#28a745',
                                                            color: 'white',
                                                            border: 'none',
                                                            padding: '5px 10px',
                                                            borderRadius: '5px',
                                                            cursor: 'pointer',
                                                            fontSize: '12px'
                                                        }}
                                                    >
                                                        Marcar Entregado
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default Admin;

