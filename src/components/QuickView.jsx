import React, { useState } from 'react';
import './QuickView.css';

const QuickView = ({ product, isOpen, onClose, onAddToCart }) => {
    const [quantity, setQuantity] = useState(1);

    if (!isOpen || !product) return null;

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            onAddToCart(product);
        }
        onClose();
        setQuantity(1);
    };

    return (
        <>
            {/* Overlay */}
            <div className="modal-overlay" onClick={onClose}></div>

            {/* Modal */}
            <div className="modal-content">
                <button className="modal-close" onClick={onClose} aria-label="Cerrar">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                <div className="modal-body">
                    {/* Product Image */}
                    <div className="modal-image-wrapper">
                        <img src={product.image} alt={product.name} className="modal-image" />
                    </div>

                    {/* Product Details */}
                    <div className="modal-details">
                        <h2 className="modal-title">{product.name}</h2>
                        <p className="modal-price">RD${product.price.toFixed(2)}</p>

                        <div className="modal-description">
                            <p>{product.description}</p>
                            <p className="modal-pattern"><strong>Diseño:</strong> {product.pattern}</p>
                        </div>

                        {/* Quantity Selector */}
                        <div className="modal-quantity">
                            <label htmlFor="quantity">Cantidad:</label>
                            <div className="quantity-controls">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    aria-label="Disminuir cantidad"
                                >
                                    -
                                </button>
                                <input
                                    type="number"
                                    id="quantity"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                    min="1"
                                />
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    aria-label="Aumentar cantidad"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* Add to Cart Button */}
                        <button className="modal-btn-add" onClick={handleAddToCart}>
                            Agregar al carrito
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default QuickView;
