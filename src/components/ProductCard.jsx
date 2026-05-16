import React, { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart, onQuickView }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="product-card"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Best Seller Badge */}
            {product.isBestSeller && (
                <div className="badge-bestseller">Más vendido</div>
            )}

            {/* Product Image */}
            <div className="product-image-wrapper">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder.svg'; }}
                />

                {/* Quick View Button - Shows on hover */}
                {isHovered && (
                    <button
                        className="btn-quick-view"
                        onClick={() => onQuickView(product)}
                    >
                        Vista rápida
                    </button>
                )}
            </div>

            {/* Product Info */}
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">RD${product.price.toFixed(2)}</p>

                {/* Add to Cart Button */}
                <button
                    className="btn-add-to-cart"
                    onClick={() => onAddToCart(product)}
                >
                    Agregar al carrito
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
