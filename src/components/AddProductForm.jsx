import React, { useState } from 'react';
import { api } from '../api';
import { categoryStructure } from '../data/categories';
import './AddProductForm.css';

const AddProductForm = ({ onProductAdded, onCancel, initialData }) => {
    const [formData, setFormData] = useState(initialData || {
        name: '',
        description: '',
        price: '',
        stock: '',
        category: '',
        subcategory: '',
        gender: '',
        image_url: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const productData = {
                ...formData,
                price: parseFloat(formData.price),
                stock: parseInt(formData.stock)
            };

            if (initialData && initialData.id) {
                await api.products.update(initialData.id, productData);
            } else {
                await api.products.create(productData);
            }
            onProductAdded();
        } catch (err) {
            console.error(err);
            setError('Error al guardar el producto. Verifique los datos.');
        } finally {
            setLoading(false);
        }
    };

    // Get subcategories based on selected category
    const selectedCategoryObj = categoryStructure.find(c => c.id === formData.category);
    const subcategories = selectedCategoryObj ? selectedCategoryObj.subcategories : [];

    return (
        <div className="add-product-form">
            <h3>{initialData ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h3>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nombre del Producto</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Descripción</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Precio ($)</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Stock</label>
                        <input
                            type="number"
                            name="stock"
                            value={formData.stock}
                            onChange={handleChange}
                            min="0"
                            required
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Categoría</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={(e) => {
                                handleChange(e);
                                // Reset subcategory when category changes
                                setFormData(prev => ({ ...prev, category: e.target.value, subcategory: '' }));
                            }}
                            required
                        >
                            <option value="">Selecciona una categoría</option>
                            {categoryStructure.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Subcategoría</label>
                        <select
                            name="subcategory"
                            value={formData.subcategory}
                            onChange={handleChange}
                            disabled={!formData.category}
                            required
                        >
                            <option value="">Selecciona una subcategoría</option>
                            {subcategories.map(s => (
                                <option key={s.id} value={s.id}>{s.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label>Género</label>
                    <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Selecciona género</option>
                        <option value="Mujer">Mujer</option>
                        <option value="Hombre">Hombre</option>
                        <option value="Unisex">Unisex</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>URL de la Imagen</label>
                    <input
                        type="url"
                        name="image_url"
                        value={formData.image_url}
                        onChange={handleChange}
                        placeholder="https://ejemplo.com/imagen.jpg"
                    />
                </div>

                <div className="form-actions">
                    <button type="button" className="btn-cancel" onClick={onCancel} disabled={loading}>
                        Cancelar
                    </button>
                    <button type="submit" className="btn-submit" disabled={loading}>
                        {loading ? 'Guardando...' : (initialData ? 'Actualizar Producto' : 'Guardar Producto')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddProductForm;
