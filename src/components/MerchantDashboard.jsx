import React, { useState, useEffect } from 'react';
import { api } from '../api';
import AddProductForm from './AddProductForm';
import './MerchantDashboard.css';

const MerchantDashboard = ({ user }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [activeTab, setActiveTab] = useState('products');
    const [paypalEmail, setPaypalEmail] = useState(user?.paypal_email || '');
    const [isSavingProfile, setIsSavingProfile] = useState(false);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const data = await api.products.listMyProducts();
            setProducts(data);
        } catch (error) {
            console.error("Failed to fetch products", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (activeTab === 'products') {
            fetchProducts();
        }
    }, [activeTab]);

    const handleSaveProfile = async () => {
        setIsSavingProfile(true);
        try {
            await api.auth.updateProfile(user.email, paypalEmail);
            alert('Perfil actualizado correctamente. Por favor vuelve a iniciar sesión para ver los cambios reflejados.');
        } catch (err) {
            console.error(err);
            alert('Error al actualizar perfil');
        } finally {
            setIsSavingProfile(false);
        }
    };

    const handleProductAdded = () => {
        setShowAddForm(false);
        setEditingProduct(null);
        fetchProducts();
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setShowAddForm(true);
    };

    const handleDelete = async (productId) => {
        if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
            try {
                await api.products.delete(productId);
                fetchProducts();
            } catch (error) {
                console.error("Failed to delete product", error);
                alert('No se pudo eliminar el producto.');
            }
        }
    };

    return (
        <div className="merchant-dashboard">
            <div className="container">
                <div className="dashboard-header">
                    <h2>Panel de Comerciante</h2>
                    <div className="dashboard-controls">
                        <button
                            className={`btn-tab ${activeTab === 'products' ? 'active' : ''}`}
                            onClick={() => setActiveTab('products')}
                        >
                            Productos
                        </button>
                        <button
                            className={`btn-tab ${activeTab === 'settings' ? 'active' : ''}`}
                            onClick={() => setActiveTab('settings')}
                        >
                            Configuración
                        </button>
                        {activeTab === 'products' && (
                            <button
                                className="btn-add-product"
                                onClick={() => {
                                    setEditingProduct(null);
                                    setShowAddForm(!showAddForm);
                                }}
                            >
                                {showAddForm ? 'Cerrar Formulario' : 'Agregar Nuevo Producto'}
                            </button>
                        )}
                    </div>
                </div>

                {activeTab === 'settings' && (
                    <div className="dashboard-section settings-section">
                        <h3>Configuración de Pagos</h3>
                        <div className="form-group">
                            <label>Correo de PayPal (para recibir pagos)</label>
                            <input
                                type="email"
                                className="form-control"
                                value={paypalEmail}
                                onChange={(e) => setPaypalEmail(e.target.value)}
                                placeholder="ejemplo@empresa.com"
                                style={{
                                    width: '100%',
                                    padding: '10px',
                                    marginTop: '5px',
                                    marginBottom: '10px',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px'
                                }}
                            />
                            <p style={{ fontSize: '0.9em', color: '#666', marginBottom: '15px' }}>
                                Los pagos de tus ventas se enviarán directamente a esta cuenta de PayPal.
                            </p>
                        </div>
                        <button
                            className="btn-primary"
                            style={{ padding: '10px 20px' }}
                            onClick={handleSaveProfile}
                            disabled={isSavingProfile}
                        >
                            {isSavingProfile ? 'Guardando...' : 'Guardar Configuración'}
                        </button>
                    </div>
                )}

                {activeTab === 'products' && showAddForm && (
                    <AddProductForm
                        onProductAdded={handleProductAdded}
                        onCancel={() => {
                            setShowAddForm(false);
                            setEditingProduct(null);
                        }}
                        initialData={editingProduct}
                    />
                )}

                {activeTab === 'products' && (
                    <div className="products-management">
                        <h3>Mis Productos</h3>
                        {loading ? (
                            <p>Cargando productos...</p>
                        ) : (
                            <div className="products-table-container">
                                <table className="products-table">
                                    <thead>
                                        <tr>
                                            <th>Imagen</th>
                                            <th>Nombre</th>
                                            <th>Categoría</th>
                                            <th>Precio</th>
                                            <th>Stock</th>
                                            <th>Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map(product => (
                                            <tr key={product.id}>
                                                <td>
                                                    <img
                                                        src={product.image_url || '/placeholder.svg'}
                                                        alt={product.name}
                                                        className="product-thumb"
                                                    />
                                                </td>
                                                <td>{product.name}</td>
                                                <td>{product.category || '-'}</td>
                                                <td>RD${product.price}</td>
                                                <td>{product.stock}</td>
                                                <td>
                                                    <button className="btn-edit" onClick={() => handleEdit(product)}>Editar</button>
                                                    <button className="btn-delete" onClick={() => handleDelete(product.id)}>Eliminar</button>
                                                </td>
                                            </tr>
                                        ))}
                                        {products.length === 0 && (
                                            <tr>
                                                <td colSpan="6" className="text-center empty-state">
                                                    <div className="empty-state-content">
                                                        <p>No tienes productos registrados.</p>
                                                        <button onClick={() => setShowAddForm(true)} className="btn-link">
                                                            Agregar mi primer producto
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MerchantDashboard;
