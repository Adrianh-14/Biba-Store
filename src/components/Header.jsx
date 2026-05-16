import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import AdBanner from './AdBanner';
import './Header.css';

const Header = ({ cartCount, onCartClick, banners, user, onLoginClick, onLogout }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    return (
        <header className="header">
            {/* Advertisement Banner */}
            {banners && banners.length > 0 && <AdBanner banners={banners} />}
            <div className="header-top">
                <div className="container">
                    <div className="header-content">
                        {/* Logo */}
                        <Link to="/" className="logo">
                            <h1>Mis Gustos</h1>
                            <p className="logo-subtitle">Perfumes y Accesorios</p>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="nav hide-mobile">
                            <NavLink to="/tienda" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Tienda</NavLink>
                            {user && user.role === 'merchant' && (
                                <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Panel</NavLink>
                            )}
                            <NavLink to="/acerca" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Acerca de</NavLink>
                            <NavLink to="/faq" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>FAQ</NavLink>
                            <NavLink to="/contacto" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Contacto</NavLink>
                        </nav>

                        {/* Right Section */}
                        <div className="header-actions">
                            {/* Social Icons - Desktop only */}
                            <div className="social-icons hide-mobile">
                                <a href="#" aria-label="Facebook" className="social-icon">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                </a>
                                <a href="#" aria-label="Instagram" className="social-icon">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                </a>
                                <a href="#" aria-label="Pinterest" className="social-icon">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                                    </svg>
                                </a>
                            </div>

                            {/* Login Button or User Menu - Desktop only */}
                            {user ? (
                                <div className="user-menu-container hide-mobile">
                                    <button
                                        className="user-menu-button"
                                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    >
                                        <img
                                            src={user.picture}
                                            alt={user.name}
                                            className="user-avatar"
                                        />
                                        <span>{user.name}</span>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="6 9 12 15 18 9"></polyline>
                                        </svg>
                                    </button>
                                    {userMenuOpen && (
                                        <div className="user-dropdown">
                                            <div className="user-dropdown-header">
                                                <p className="user-name">{user.name}</p>
                                                <p className="user-email">{user.email}</p>
                                            </div>
                                            <button
                                                className="user-dropdown-item"
                                                onClick={() => {
                                                    onLogout();
                                                    setUserMenuOpen(false);
                                                }}
                                            >
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                                    <polyline points="16 17 21 12 16 7"></polyline>
                                                    <line x1="21" y1="12" x2="9" y2="12"></line>
                                                </svg>
                                                Cerrar sesión
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <button className="btn-login hide-mobile" onClick={onLoginClick}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                    Iniciar sesión
                                </button>
                            )}

                            {/* Cart Button */}
                            <button className="cart-button" onClick={onCartClick} aria-label="Carrito de compras">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="9" cy="21" r="1" />
                                    <circle cx="20" cy="21" r="1" />
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                </svg>
                                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                            </button>

                            {/* Mobile Menu Toggle */}
                            <button
                                className="mobile-menu-toggle hide-desktop"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                aria-label="Menú"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="3" y1="12" x2="21" y2="12" />
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <line x1="3" y1="18" x2="21" y2="18" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <nav className="mobile-nav hide-desktop">
                    <NavLink to="/tienda" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Tienda</NavLink>
                    <NavLink to="/acerca" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Acerca de</NavLink>
                    <NavLink to="/faq" className="nav-link" onClick={() => setMobileMenuOpen(false)}>FAQ</NavLink>
                    <NavLink to="/contacto" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Contacto</NavLink>
                    {user ? (
                        <>
                            <div className="mobile-user-info">
                                <img src={user.picture} alt={user.name} className="user-avatar-mobile" />
                                <div>
                                    <p className="user-name-mobile">{user.name}</p>
                                    <p className="user-email-mobile">{user.email}</p>
                                </div>
                            </div>
                            <button
                                className="btn-logout-mobile"
                                onClick={() => {
                                    onLogout();
                                    setMobileMenuOpen(false);
                                }}
                            >
                                Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <button className="btn-login-mobile" onClick={() => {
                            onLoginClick();
                            setMobileMenuOpen(false);
                        }}>Iniciar sesión</button>
                    )}
                </nav>
            )}
        </header>
    );
};

export default Header;
