import React, { useState } from 'react';
import './Cart.css';
import PayPalCheckout from './PayPalCheckout';

const Cart = ({ isOpen, onClose, cartItems, onRemoveItem, onUpdateQuantity }) => {
    const [showCheckout, setShowCheckout] = useState(false);
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (!isOpen) return null;

    const handleClose = () => {
        setShowCheckout(false);
        onClose();
    };

    return (
        <>
            {/* Overlay */}
            <div className="cart-overlay" onClick={handleClose}></div>

            {/* Cart Panel */}
            <div className={`cart-panel ${showCheckout ? 'checkout-mode' : ''}`}>
                <div className="cart-header">
                    <h2>{showCheckout ? 'Finalizar Compra' : 'Carrito de compras'}</h2>
                    <button className="cart-close" onClick={handleClose} aria-label="Cerrar carrito">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <div className="cart-content">
                    {showCheckout ? (
                        <PayPalCheckout
                            cartItems={cartItems}
                            onClose={() => setShowCheckout(false)}
                        />
                    ) : (
                        cartItems.length === 0 ? (
                            <div className="cart-empty">
                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="9" cy="21" r="1" />
                                    <circle cx="20" cy="21" r="1" />
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                </svg>
                                <p>Tu carrito está vacío</p>
                            </div>
                        ) : (
                            <>
                                <div className="cart-items">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="cart-item">
                                            <img src={item.image} alt={item.name} className="cart-item-image" />
                                            <div className="cart-item-details">
                                                <h3>{item.name}</h3>
                                                <p className="cart-item-price">RD${item.price.toFixed(2)}</p>

                                                <div className="cart-item-quantity">
                                                    <button
                                                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                                        aria-label="Disminuir cantidad"
                                                    >
                                                        -
                                                    </button>
                                                    <span>{item.quantity}</span>
                                                    <button
                                                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                                        aria-label="Aumentar cantidad"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                            <button
                                                className="cart-item-remove"
                                                onClick={() => onRemoveItem(item.id)}
                                                aria-label="Eliminar producto"
                                            >
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <line x1="18" y1="6" x2="6" y2="18" />
                                                    <line x1="6" y1="6" x2="18" y2="18" />
                                                </svg>
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className="cart-footer">
                                    <div className="cart-total">
                                        <span>Total:</span>
                                        <span className="cart-total-amount">RD${total.toFixed(2)}</span>
                                    </div>
                                    <button className="btn-checkout" onClick={() => setShowCheckout(true)}>Finalizar compra</button>
                                    <button className="btn-chat">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                        </svg>
                                        ¡Chatea con nosotros!
                                    </button>
                                </div>
                            </>
                        )
                    )}
                </div>
            </div>
        </>
    );
};

export default Cart;
