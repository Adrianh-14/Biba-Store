import React, { useState, useEffect, useMemo } from 'react';
import ProductGrid from './ProductGrid';
import ProductCard from './ProductCard';
import './ShopPage.css';
import { api } from '../api';
import { categoryStructure, getCategoryCount } from '../data/categories';

const ShopPage = ({ onAddToCart, onQuickView, user }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('todos');
    const [selectedSubcategory, setSelectedSubcategory] = useState(null);
    const [expandedCategories, setExpandedCategories] = useState([]);
    const [selectedGender, setSelectedGender] = useState('Todos');
    const [priceRange, setPriceRange] = useState([0, 5000]);
    const [sortBy, setSortBy] = useState('popular');
    const [showFilters, setShowFilters] = useState(false);

    // Verify that the user has the required role
    const hasRole = user && user.role === 'merchant';

    // Implement delete logic within the component if needed, 
    // ensuring to call the delete API endpoint and refresh the list.
    const handleDelete = async (id) => {
        if (!hasRole) return;
        if (window.confirm('¿Eliminar producto?')) {
            await api.products.delete(id);
            fetchProducts();
        }
    };

    useEffect(() => {
        const fetchProducts = async () => {
            console.log('[ShopPage] Starting fetchProducts...');
            try {
                const data = await api.products.list();
                console.log('[ShopPage] Products fetched:', data);
                // Map API fields to component expectations
                const mappedProducts = data.map(p => ({
                    ...p,
                    image: p.image_url || '/placeholder.svg'
                }));
                setProducts(mappedProducts);
            } catch (err) {
                console.error("[ShopPage] Failed to fetch products", err);
                setError("No se pudieron cargar los productos.");
            } finally {
                console.log('[ShopPage] Setting loading to false');
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    // Filter products
    const filteredProducts = useMemo(() => {
        let filtered = products;

        // Filter by search
        if (searchQuery) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (p.vendor && p.vendor.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }

        // Filter by category and subcategory
        if (selectedCategory !== 'todos') {
            if (selectedSubcategory) {
                filtered = filtered.filter(p => p.subcategory === selectedSubcategory);
            } else {
                // Show all products in the category
                filtered = filtered.filter(p => p.category === selectedCategory);
            }
        }

        // Filter by gender
        if (selectedGender !== 'Todos') {
            filtered = filtered.filter(p => p.gender === selectedGender || p.gender === 'Unisex');
        }

        // Filter by price
        filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

        // Sort products
        switch (sortBy) {
            case 'price-asc':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'popular':
            default:
                filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
                break;
        }

        return filtered;
    }, [products, searchQuery, selectedCategory, selectedSubcategory, selectedGender, priceRange, sortBy]);

    if (loading) return <div className="container" style={{ padding: '50px', textAlign: 'center' }}>Cargando productos...</div>;
    if (error) return <div className="container" style={{ padding: '50px', textAlign: 'center', color: 'red' }}>{error}</div>;

    const getIconSVG = (iconName) => {
        const icons = {
            grid: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7"></rect>
                    <rect x="14" y="3" width="7" height="7"></rect>
                    <rect x="14" y="14" width="7" height="7"></rect>
                    <rect x="3" y="14" width="7" height="7"></rect>
                </svg>
            ),
            layers: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                    <path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path>
                </svg>
            ),
            sparkles: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3"></circle>
                    <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24"></path>
                </svg>
            ),
            home: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
            ),
            shirt: (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.47a1 1 0 00.99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.84l.58-3.47a2 2 0 00-1.34-2.23z"></path>
                </svg>
            )
        };
        return icons[iconName] || icons.grid;
    };

    // Handle Category Click
    const handleCategoryClick = (categoryId) => {
        if (selectedCategory === categoryId) {
            // Toggle expansion if already selected
            if (expandedCategories.includes(categoryId)) {
                setExpandedCategories(expandedCategories.filter(id => id !== categoryId));
            } else {
                setExpandedCategories([...expandedCategories, categoryId]);
            }
        } else {
            setSelectedCategory(categoryId);
            setSelectedSubcategory(null);
            if (!expandedCategories.includes(categoryId)) {
                setExpandedCategories([...expandedCategories, categoryId]);
            }
        }
    };

    // Handle Subcategory Click
    const handleSubcategoryClick = (categoryId, subcategoryId) => {
        setSelectedCategory(categoryId);
        setSelectedSubcategory(subcategoryId);
    };

    return (
        <div className="shop-page">
            <div className="container">
                <div className="shop-layout">
                    {/* Sidebar Filters */}
                    <aside className={`shop-sidebar ${showFilters ? 'show' : ''}`}>
                        <div className="sidebar-header">
                            <h2>Filtros</h2>
                            <button
                                className="close-filters hide-desktop"
                                onClick={() => setShowFilters(false)}
                            >
                                ✕
                            </button>
                        </div>

                        {/* Categories */}
                        <div className="filter-section">
                            <h3>Categorías</h3>
                            <div className="filter-options">
                                {categoryStructure.map(category => (
                                    <div key={category.id} className="category-group">
                                        <button
                                            className={`filter-option ${selectedCategory === category.id && !selectedSubcategory ? 'active' : ''}`}
                                            onClick={() => handleCategoryClick(category.id)}
                                        >
                                            <span className="filter-icon">
                                                {getIconSVG(category.icon)}
                                            </span>
                                            <span className="filter-label">{category.name}</span>
                                            <span className="filter-count">
                                                {getCategoryCount(products, category.id)}
                                            </span>
                                            {category.subcategories.length > 0 && (
                                                <svg
                                                    className={`filter-expand ${expandedCategories.includes(category.id) ? 'expanded' : ''}`}
                                                    width="12"
                                                    height="12"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <polyline points="6 9 12 15 18 9"></polyline>
                                                </svg>
                                            )}
                                            {selectedCategory === category.id && !selectedSubcategory && category.subcategories.length === 0 && (
                                                <svg className="filter-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="9 18 15 12 9 6"></polyline>
                                                </svg>
                                            )}
                                        </button>

                                        {/* Subcategories */}
                                        {category.subcategories.length > 0 && expandedCategories.includes(category.id) && (
                                            <div className="subcategory-list">
                                                {category.subcategories.map(subcategory => (
                                                    <button
                                                        key={subcategory.id}
                                                        className={`filter-option subcategory ${selectedSubcategory === subcategory.id ? 'active' : ''}`}
                                                        onClick={() => handleSubcategoryClick(category.id, subcategory.id)}
                                                    >
                                                        <span className="filter-label">{subcategory.name}</span>
                                                        <span className="filter-count">
                                                            {getCategoryCount(products, category.id, subcategory.id)}
                                                        </span>
                                                        {selectedSubcategory === subcategory.id && (
                                                            <svg className="filter-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                <polyline points="9 18 15 12 9 6"></polyline>
                                                            </svg>
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="filter-section">
                            <h3>Precio</h3>
                            <div className="price-inputs">
                                <input
                                    type="number"
                                    value={priceRange[0]}
                                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                                    placeholder="0"
                                    min="0"
                                />
                                <span>-</span>
                                <input
                                    type="number"
                                    value={priceRange[1]}
                                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                    placeholder="RD$5000"
                                    min="0"
                                />
                            </div>
                            <div className="price-range-display">
                                RD${priceRange[0]} - RD${priceRange[1]}
                            </div>
                        </div>

                        {/* Gender */}
                        <div className="filter-section">
                            <h3>Género</h3>
                            <div className="filter-options">
                                {['Todos', 'Mujer', 'Hombre', 'Unisex'].map(gender => (
                                    <button
                                        key={gender}
                                        className={`filter-option ${selectedGender === gender ? 'active' : ''}`}
                                        onClick={() => setSelectedGender(gender)}
                                    >
                                        <span className="filter-label">{gender}</span>
                                        {selectedGender === gender && (
                                            <svg className="filter-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="9 18 15 12 9 6"></polyline>
                                            </svg>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="shop-main">
                        {/* Search and Sort Bar */}
                        <div className="shop-controls">
                            <button
                                className="toggle-filters hide-desktop"
                                onClick={() => setShowFilters(true)}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="4" y1="6" x2="20" y2="6"></line>
                                    <line x1="4" y1="12" x2="20" y2="12"></line>
                                    <line x1="4" y1="18" x2="20" y2="18"></line>
                                </svg>
                                Filtros
                            </button>

                            <div className="search-bar">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <path d="m21 21-4.35-4.35"></path>
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Buscar productos..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            <div className="sort-controls">
                                <label>Ordenar por:</label>
                                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                                    <option value="popular">Más populares</option>
                                    <option value="price-asc">Precio: Menor a Mayor</option>
                                    <option value="price-desc">Precio: Mayor a Menor</option>
                                    <option value="name">Nombre A-Z</option>
                                </select>
                            </div>
                        </div>

                        {/* Products Count */}
                        <div className="products-count">
                            {filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
                        </div>

                        {/* Products Grid */}
                        <div className="products-grid">
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map(product => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onAddToCart={onAddToCart}
                                        onQuickView={onQuickView}
                                    />
                                ))
                            ) : (
                                <div className="no-products">
                                    <p>No se encontraron productos que coincidan con los filtros seleccionados.</p>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => {
                                            setSearchQuery('');
                                            setSelectedCategory('todos');
                                            setSelectedSubcategory(null);
                                            setSelectedGender('Todos');
                                            setPriceRange([0, 150]);
                                            setExpandedCategories([]);
                                        }}
                                    >
                                        Limpiar filtros
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopPage;