// Category structure for the Biba store
export const categoryStructure = [
    {
        id: 'todos',
        name: 'Todos',
        icon: 'grid',
        subcategories: []
    },
    {
        id: 'cosmeticos',
        name: 'Cosméticos',
        icon: 'layers',
        subcategories: [
            { id: 'maquillajes', name: 'Maquillajes' },
            { id: 'perfumes-hombre', name: 'Perfumes Hombre' },
            { id: 'perfumes-mujer', name: 'Perfumes Mujer' }
        ]
    },
    {
        id: 'accesorios',
        name: 'Accesorios',
        icon: 'sparkles',
        subcategories: [
            { id: 'cadenas-hombre', name: 'Cadenas Hombre' },
            { id: 'cadenas-mujer', name: 'Cadenas Mujer' },
            { id: 'bolsas-carteras', name: 'Bolsas y Carteras' }
        ]
    },
    {
        id: 'muebleria-interiores',
        name: 'Mueblería e Interiores',
        icon: 'home',
        subcategories: [
            { id: 'muebles', name: 'Muebles' },
            { id: 'decoracion', name: 'Decoración' },
            { id: 'textiles-hogar', name: 'Textiles del Hogar' }
        ]
    },
    {
        id: 'ropa',
        name: 'Ropa',
        icon: 'shirt',
        subcategories: [
            { id: 'ropa-hombre', name: 'Ropa Hombre' },
            { id: 'ropa-mujer', name: 'Ropa Mujer' },
            { id: 'ropa-unisex', name: 'Ropa Unisex' }
        ]
    }
];

// Helper function to get all products count for a category
export const getCategoryCount = (products, categoryId, subcategoryId = null) => {
    if (categoryId === 'todos') return products.length;

    if (subcategoryId) {
        return products.filter(p => p.subcategory === subcategoryId).length;
    }

    const category = categoryStructure.find(c => c.id === categoryId);
    if (!category || !category.subcategories.length) {
        return products.filter(p => p.category === categoryId).length;
    }

    // Count all products in subcategories
    const subcategoryIds = category.subcategories.map(s => s.id);
    return products.filter(p => subcategoryIds.includes(p.subcategory)).length;
};
