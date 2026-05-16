// Product data for the Biba store
export const products = [
    // ========== COSMÉTICOS - MAQUILLAJES ==========
    {
        id: 1,
        name: 'Labial Mate Ruby Red',
        price: 32.99,
        image: '/images/bag-pink.png',
        isBestSeller: true,
        category: 'cosmeticos',
        subcategory: 'maquillajes',
        gender: 'Mujer',
        rating: 4.9,
        stock: 18,
        vendor: 'Beauty Palace',
        description: 'Labial de larga duración con acabado mate y color intenso.'
    },
    {
        id: 2,
        name: 'Paleta de Sombras Sunset',
        price: 65.99,
        image: '/images/bag-coral.png',
        isBestSeller: false,
        category: 'cosmeticos',
        subcategory: 'maquillajes',
        gender: 'Mujer',
        rating: 4.9,
        stock: 12,
        vendor: 'Glamour Store',
        description: 'Paleta con 12 tonos cálidos perfectos para cualquier ocasión.'
    },
    {
        id: 3,
        name: 'Base Líquida HD',
        price: 45.00,
        image: '/images/bag-yellow.png',
        isBestSeller: false,
        category: 'cosmeticos',
        subcategory: 'maquillajes',
        gender: 'Mujer',
        rating: 4.8,
        stock: 25,
        vendor: 'Beauty Palace',
        description: 'Base de cobertura completa con acabado natural.'
    },

    // ========== COSMÉTICOS - PERFUMES MUJER ==========
    {
        id: 4,
        name: 'Perfume Vanilla Noir',
        price: 72.99,
        image: '/images/bag-purple.png',
        isBestSeller: true,
        category: 'cosmeticos',
        subcategory: 'perfumes-mujer',
        gender: 'Mujer',
        rating: 4.8,
        stock: 8,
        vendor: 'Luxury Scents',
        description: 'Fragancia sofisticada con notas de vainilla y especias.'
    },
    {
        id: 5,
        name: 'Eau de Parfum Floral Dream',
        price: 65.99,
        image: '/images/bag-pink.png',
        isBestSeller: false,
        category: 'cosmeticos',
        subcategory: 'perfumes-mujer',
        gender: 'Mujer',
        rating: 4.7,
        stock: 15,
        vendor: 'Luxury Scents',
        description: 'Perfume floral con notas de jazmín y rosa.'
    },

    // ========== COSMÉTICOS - PERFUMES HOMBRE ==========
    {
        id: 6,
        name: 'Colonia Black Edition',
        price: 68.00,
        image: '/images/bag-grey.png',
        isBestSeller: true,
        category: 'cosmeticos',
        subcategory: 'perfumes-hombre',
        gender: 'Hombre',
        rating: 4.9,
        stock: 10,
        vendor: 'Luxury Scents',
        description: 'Fragancia masculina intensa con notas amaderadas.'
    },
    {
        id: 7,
        name: 'Eau de Toilette Sport',
        price: 55.00,
        image: '/images/bag-blue.png',
        isBestSeller: false,
        category: 'cosmeticos',
        subcategory: 'perfumes-hombre',
        gender: 'Hombre',
        rating: 4.6,
        stock: 20,
        vendor: 'Luxury Scents',
        description: 'Fragancia fresca y deportiva para el día a día.'
    },

    // ========== ACCESORIOS - CADENAS MUJER ==========
    {
        id: 8,
        name: 'Collar Artesanal Dorado',
        price: 42.00,
        image: '/images/bag-yellow.png',
        isBestSeller: false,
        category: 'accesorios',
        subcategory: 'cadenas-mujer',
        gender: 'Mujer',
        rating: 4.8,
        stock: 12,
        vendor: 'Jewelry Dreams',
        description: 'Collar hecho a mano con cuentas naturales y baño de oro.'
    },
    {
        id: 9,
        name: 'Cadena Fina con Dije',
        price: 35.00,
        image: '/images/bag-pink.png',
        isBestSeller: true,
        category: 'accesorios',
        subcategory: 'cadenas-mujer',
        gender: 'Mujer',
        rating: 4.9,
        stock: 18,
        vendor: 'Jewelry Dreams',
        description: 'Cadena delicada de plata con dije de corazón.'
    },

    // ========== ACCESORIOS - CADENAS HOMBRE ==========
    {
        id: 10,
        name: 'Cadena Gruesa Acero',
        price: 48.00,
        image: '/images/bag-grey.png',
        isBestSeller: false,
        category: 'accesorios',
        subcategory: 'cadenas-hombre',
        gender: 'Hombre',
        rating: 4.7,
        stock: 15,
        vendor: 'Urban Style',
        description: 'Cadena de acero inoxidable estilo urbano.'
    },
    {
        id: 11,
        name: 'Collar Minimalista Negro',
        price: 32.00,
        image: '/images/bag-grey.png',
        isBestSeller: false,
        category: 'accesorios',
        subcategory: 'cadenas-hombre',
        gender: 'Hombre',
        rating: 4.6,
        stock: 22,
        vendor: 'Urban Style',
        description: 'Collar de cuero negro con cierre de acero.'
    },

    // ========== ACCESORIOS - BOLSAS Y CARTERAS ==========
    {
        id: 12,
        name: 'Bolsa Girasoles',
        price: 15.00,
        image: '/images/bag-blue.png',
        isBestSeller: true,
        category: 'accesorios',
        subcategory: 'bolsas-carteras',
        gender: 'Unisex',
        rating: 4.8,
        stock: 42,
        vendor: 'Biba Official',
        description: 'Bolsa de tela con diseño único y colorido.'
    },
    {
        id: 13,
        name: 'Bolsa Peces Naranjas',
        price: 15.00,
        image: '/images/bag-lightblue.png',
        isBestSeller: true,
        category: 'accesorios',
        subcategory: 'bolsas-carteras',
        gender: 'Unisex',
        rating: 4.9,
        stock: 38,
        vendor: 'Biba Official',
        description: 'Bolsa de tela con patrón de peces naranjas.'
    },
    {
        id: 14,
        name: 'Bolsa Flamencos',
        price: 15.00,
        image: '/images/bag-pink.png',
        isBestSeller: false,
        category: 'accesorios',
        subcategory: 'bolsas-carteras',
        gender: 'Mujer',
        rating: 4.9,
        stock: 25,
        vendor: 'Biba Official',
        description: 'Bolsa de tela con patrón de flamencos abstractos.'
    },
    {
        id: 15,
        name: 'Bolsa Hojas Tropicales',
        price: 15.00,
        image: '/images/bag-yellow.png',
        isBestSeller: false,
        category: 'accesorios',
        subcategory: 'bolsas-carteras',
        gender: 'Unisex',
        rating: 4.8,
        stock: 30,
        vendor: 'Biba Official',
        description: 'Bolsa de tela con patrón de hojas tropicales.'
    },

    // ========== MUEBLERÍA E INTERIORES - MUEBLES ==========
    {
        id: 16,
        name: 'Silla Moderna Escandinava',
        price: 89.00,
        image: '/images/bag-grey.png',
        isBestSeller: false,
        category: 'muebleria-interiores',
        subcategory: 'muebles',
        gender: 'Unisex',
        rating: 4.7,
        stock: 8,
        vendor: 'Home Design Co',
        description: 'Silla de diseño escandinavo con patas de madera.'
    },
    {
        id: 17,
        name: 'Mesa de Centro Minimalista',
        price: 125.00,
        image: '/images/bag-grey.png',
        isBestSeller: false,
        category: 'muebleria-interiores',
        subcategory: 'muebles',
        gender: 'Unisex',
        rating: 4.8,
        stock: 5,
        vendor: 'Home Design Co',
        description: 'Mesa de centro con diseño minimalista y acabado en madera.'
    },

    // ========== MUEBLERÍA E INTERIORES - DECORACIÓN ==========
    {
        id: 18,
        name: 'Espejo Redondo Dorado',
        price: 55.00,
        image: '/images/bag-yellow.png',
        isBestSeller: true,
        category: 'muebleria-interiores',
        subcategory: 'decoracion',
        gender: 'Unisex',
        rating: 4.9,
        stock: 12,
        vendor: 'Deco Dreams',
        description: 'Espejo decorativo con marco dorado de 60cm.'
    },
    {
        id: 19,
        name: 'Vela Aromática Lavanda',
        price: 18.00,
        image: '/images/bag-purple.png',
        isBestSeller: true,
        category: 'muebleria-interiores',
        subcategory: 'decoracion',
        gender: 'Unisex',
        rating: 4.9,
        stock: 35,
        vendor: 'Deco Dreams',
        description: 'Vela de cera natural con aroma relajante a lavanda.'
    },

    // ========== MUEBLERÍA E INTERIORES - TEXTILES DEL HOGAR ==========
    {
        id: 20,
        name: 'Cojín Decorativo Geométrico',
        price: 28.00,
        image: '/images/bag-green.png',
        isBestSeller: false,
        category: 'muebleria-interiores',
        subcategory: 'textiles-hogar',
        gender: 'Unisex',
        rating: 4.6,
        stock: 22,
        vendor: 'Textile House',
        description: 'Cojín con diseño geométrico moderno 45x45cm.'
    },
    {
        id: 21,
        name: 'Manta Tejida Artesanal',
        price: 45.00,
        image: '/images/bag-coral.png',
        isBestSeller: false,
        category: 'muebleria-interiores',
        subcategory: 'textiles-hogar',
        gender: 'Unisex',
        rating: 4.8,
        stock: 10,
        vendor: 'Textile House',
        description: 'Manta suave tejida a mano con materiales naturales.'
    },

    // ========== ROPA - ROPA MUJER ==========
    {
        id: 22,
        name: 'Pañuelo de Seda Floral',
        price: 35.00,
        image: '/images/bag-pink.png',
        isBestSeller: true,
        category: 'ropa',
        subcategory: 'ropa-mujer',
        gender: 'Mujer',
        rating: 4.8,
        stock: 16,
        vendor: 'Fashion Boutique',
        description: 'Pañuelo de seda 100% con diseño floral elegante.'
    },
    {
        id: 23,
        name: 'Vestido Casual Verano',
        price: 52.00,
        image: '/images/bag-yellow.png',
        isBestSeller: false,
        category: 'ropa',
        subcategory: 'ropa-mujer',
        gender: 'Mujer',
        rating: 4.7,
        stock: 14,
        vendor: 'Fashion Boutique',
        description: 'Vestido ligero perfecto para días soleados.'
    },

    // ========== ROPA - ROPA HOMBRE ==========
    {
        id: 24,
        name: 'Camisa Lino Blanca',
        price: 48.00,
        image: '/images/bag-grey.png',
        isBestSeller: false,
        category: 'ropa',
        subcategory: 'ropa-hombre',
        gender: 'Hombre',
        rating: 4.6,
        stock: 18,
        vendor: 'Men\'s Fashion',
        description: 'Camisa de lino 100% ideal para verano.'
    },

    // ========== ROPA - ROPA UNISEX ==========
    {
        id: 25,
        name: 'Camiseta Estampada Tropical',
        price: 22.00,
        image: '/images/bag-yellow.png',
        isBestSeller: false,
        category: 'ropa',
        subcategory: 'ropa-unisex',
        gender: 'Unisex',
        rating: 4.5,
        stock: 40,
        vendor: 'Street Style',
        description: 'Camiseta de algodón con estampado tropical colorido.'
    },
    {
        id: 26,
        name: 'Gorra Bordada',
        price: 20.00,
        image: '/images/bag-grey.png',
        isBestSeller: false,
        category: 'ropa',
        subcategory: 'ropa-unisex',
        gender: 'Unisex',
        rating: 4.6,
        stock: 28,
        vendor: 'Street Style',
        description: 'Gorra de algodón con bordado personalizado.'
    }
];
