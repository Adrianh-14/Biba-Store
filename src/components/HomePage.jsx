import React from 'react';
import './HomePage.css';
import AdBanner from './AdBanner';

const HomePage = ({ banners, onShopNow }) => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <h1>Bolsas llenas de color y estilo para ti</h1>
                        <p>Descubre nuestra nueva colección de accesorios, cosméticos y decoración.</p>
                        <button className="btn btn-primary" onClick={onShopNow}>
                            Ver Tienda
                        </button>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="featured-categories">
                <div className="container">
                    <h2>Categorías Destacadas</h2>
                    <div className="categories-grid">
                        <div className="category-card" onClick={onShopNow}>
                            <div className="category-icon">💄</div>
                            <h3>Cosméticos</h3>
                            <p>Maquillaje y perfumes</p>
                        </div>
                        <div className="category-card" onClick={onShopNow}>
                            <div className="category-icon">👜</div>
                            <h3>Accesorios</h3>
                            <p>Bolsas y joyería</p>
                        </div>
                        <div className="category-card" onClick={onShopNow}>
                            <div className="category-icon">🏠</div>
                            <h3>Hogar</h3>
                            <p>Decoración y muebles</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
