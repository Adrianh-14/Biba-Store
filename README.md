# Biba Store - Tienda de Bolsas de Tela

Una aplicación React moderna que replica la plantilla Wix de tienda de accesorios con diseño minimalista y funcionalidad completa de e-commerce.

## 🎨 Características

- ✅ Diseño minimalista y limpio
- ✅ Totalmente responsive (móvil, tablet, desktop)
- ✅ Carrito de compras funcional
- ✅ Modal de vista rápida de productos
- ✅ Animaciones suaves y transiciones
- ✅ Arquitectura limpia y componentes reutilizables
- ✅ 8 productos únicos con patrones coloridos

## 📁 Estructura del Proyecto

```
biba-store/
├── public/
│   └── images/          # Imágenes de productos
├── src/
│   ├── components/      # Componentes React
│   │   ├── Header.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── ProductCard.jsx
│   │   ├── Cart.jsx
│   │   └── QuickView.jsx
│   ├── data/
│   │   └── products.js  # Datos de productos
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Punto de entrada
│   └── index.css        # Estilos globales
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Instalación

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Pasos

1. **Navegar al directorio del proyecto:**
   ```bash
   cd C:\Users\adria\.gemini\antigravity\scratch\biba-store
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador:**
   La aplicación se abrirá automáticamente en `http://localhost:3000`

## 📱 Responsive Design

La aplicación está optimizada para diferentes tamaños de pantalla:

- **Desktop (>1200px):** Grid de 4 columnas
- **Tablet (768px-1200px):** Grid de 3 columnas
- **Móvil grande (480px-768px):** Grid de 2 columnas
- **Móvil pequeño (<480px):** Grid de 1 columna

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **CSS3** - Estilos con variables CSS y animaciones
- **JavaScript ES6+** - Lógica de la aplicación

## 🎯 Funcionalidades

### Header
- Logo y subtítulo
- Navegación (Tienda, Acerca de, FAQ, Contacto)
- Iconos sociales (Facebook, Instagram, Pinterest)
- Botón de inicio de sesión
- Carrito con contador de productos
- Menú móvil responsive

### Productos
- Grid responsive de productos
- Hover effects con animación
- Etiqueta "Más vendido"
- Botón "Vista rápida" al hacer hover
- Botón "Agregar al carrito"

### Carrito de Compras
- Panel deslizante lateral
- Agregar/eliminar productos
- Ajustar cantidad
- Cálculo automático del total
- Botón de checkout
- Botón de chat

### Vista Rápida
- Modal con detalles del producto
- Selector de cantidad
- Agregar múltiples unidades al carrito
- Diseño responsive

## 🎨 Personalización

### Colores
Los colores se pueden modificar en `src/index.css`:

```css
:root {
  --color-primary: #000000;
  --color-secondary: #ffffff;
  --color-text: #333333;
  /* ... más variables */
}
```

### Productos
Para agregar o modificar productos, edita `src/data/products.js`

## 📦 Build para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`

## 🤝 Contribución

Este proyecto fue creado como una réplica de la plantilla Wix "Biba - Bolsas llenas de color"

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.
