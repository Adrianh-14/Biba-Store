import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './components/HomePage';
import ShopPage from './components/ShopPage';
import AboutPage from './components/AboutPage';
import FAQPage from './components/FAQPage';
import ContactPage from './components/ContactPage';
import Cart from './components/Cart';
import QuickView from './components/QuickView';
import LoginModal from './components/LoginModal';
import MerchantDashboard from './components/MerchantDashboard';
import { products } from './data/products';
import './App.css';

function App() {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    // Load user from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('bibaUser');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    // Advertisement banners
    const banners = [
        {
            image: '/banner_free_shipping_1770170868341.png',
            alt: 'Envío gratis en compras mayores a $50',
            link: '/tienda',
            bgColor: '#8B5CF6'
        },
        {
            text: '🌸 NUEVA COLECCIÓN PRIMAVERA 2026 - ¡Descúbrela ahora!',
            link: '/tienda',
            bgColor: 'linear-gradient(135deg, #FF6B6B 0%, #FFD93D 100%)'
        },
        {
            text: '💰 20% DE DESCUENTO - Usa código: BIBA20',
            link: '/tienda',
            bgColor: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)'
        },
        {
            text: '🌿 BOLSAS ECO-FRIENDLY - Cuida el planeta con estilo',
            link: '/tienda',
            bgColor: 'linear-gradient(135deg, #56AB2F 0%, #A8E063 100%)'
        },
        {
            text: '⭐ ENVÍO EXPRESS DISPONIBLE - Recibe en 24-48 horas',
            link: '/contacto',
            bgColor: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)'
        }
    ];

    // Add product to cart
    const handleAddToCart = (product) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);

            if (existingItem) {
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prevItems, { ...product, quantity: 1 }];
        });
    };

    // Remove item from cart
    const handleRemoveItem = (productId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    };

    // Update item quantity
    const handleUpdateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) {
            handleRemoveItem(productId);
            return;
        }

        setCartItems(prevItems =>
            prevItems.map(item =>
                item.id === productId
                    ? { ...item, quantity: newQuantity }
                    : item
            )
        );
    };

    // Open quick view modal
    const handleQuickView = (product) => {
        setQuickViewProduct(product);
    };

    // Close quick view modal
    const handleCloseQuickView = () => {
        setQuickViewProduct(null);
    };

    // Handle Google login
    const handleGoogleLogin = (userData) => {
        setUser(userData);
        localStorage.setItem('bibaUser', JSON.stringify(userData));
    };

    // Handle logout
    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem('bibaUser');
    };

    // Calculate total cart items
    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="app">
            <Header
                cartCount={cartCount}
                onCartClick={() => setIsCartOpen(true)}
                banners={banners}
                user={user}
                onLoginClick={() => setIsLoginModalOpen(true)}
                onLogout={handleLogout}
            />

            <main className="main-content">
                <Routes>
                    <Route path="/" element={<HomePage banners={banners} onShopNow={() => navigate('/tienda')} />} />
                    <Route
                        path="/tienda"
                        element={
                            <ShopPage
                                onAddToCart={handleAddToCart}
                                onQuickView={handleQuickView}
                                user={user}
                            />
                        }
                    />
                    <Route path="/acerca" element={<AboutPage />} />
                    <Route path="/faq" element={<FAQPage />} />
                    <Route path="/contacto" element={<ContactPage />} />
                    <Route
                        path="/dashboard"
                        element={
                            user && user.role === 'merchant' ? (
                                <MerchantDashboard user={user} />
                            ) : (
                                <div className="container" style={{ padding: '50px', textAlign: 'center' }}>
                                    <h2>Acceso Denegado</h2>
                                    <p>Debes iniciar sesión como comerciante para ver esta página.</p>
                                </div>
                            )
                        }
                    />
                </Routes>
            </main>

            <Cart
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cartItems}
                onRemoveItem={handleRemoveItem}
                onUpdateQuantity={handleUpdateQuantity}
            />

            {quickViewProduct && (
                <QuickView
                    product={quickViewProduct}
                    onClose={handleCloseQuickView}
                    onAddToCart={handleAddToCart}
                />
            )}

            {/* Login Modal */}
            <LoginModal
                isOpen={isLoginModalOpen}
                onClose={() => setIsLoginModalOpen(false)}
                onLoginSuccess={handleGoogleLogin}
            />
        </div>
    );
}

export default App;
