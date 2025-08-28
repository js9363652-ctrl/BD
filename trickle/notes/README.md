# TechStore - Ecommerce de Equipos de Cómputo

## Descripción del Proyecto
TechStore es una aplicación de ecommerce especializada en la venta de equipos de cómputo, desarrollada con React 18, TailwindCSS y base de datos Trickle Database.

## Funcionalidades Principales

### Navegación
- **Barra de navegación**: Logo, menú hamburguesa, barra de búsqueda, perfil de usuario y carrito de compras
- **Menú hamburguesa**: Navegación por categorías (Laptops, PC, Mouse, Teclados, Ofertas)
- **Búsqueda en tiempo real**: Filtrado de productos por nombre y categoría
- **Carrusel principal**: Rotación automática de imágenes destacadas con PC Gamer, Laptop Empresarial y Computadora de Escritorio

### Catálogo de Productos
- **Visualización de productos**: Grid responsivo con cards de productos
- **Información detallada**: Nombre, descripción, precio, marca, categoría, disponibilidad
- **Gestión de stock**: Indicadores visuales de disponibilidad
- **Precios con descuento**: Visualización de precio original tachado

### Carrito de Compras
- **Sidebar deslizante**: Panel lateral con productos agregados
- **Gestión de cantidades**: Incrementar/decrementar productos
- **Persistencia local**: Almacenamiento en localStorage
- **Cálculo automático**: Total de productos y precios

## Estructura de Archivos

### Componentes
- `Header.js`: Barra de navegación principal
- `Carousel.js`: Carrusel de imágenes principal con rotación automática
- `ProductCard.js`: Tarjeta individual de producto
- `CartSidebar.js`: Panel lateral del carrito
- `MobileMenu.js`: Menú hamburguesa para móviles

### Utilidades
- `productData.js`: Gestión de datos de productos con integración a base de datos
- `cartStore.js`: Funciones de almacenamiento del carrito

### Base de Datos
- **Tabla `product`**: Almacena información completa de productos
- **Campos**: name, description, price, originalPrice, category, brand, image, inStock, featured

## Tecnologías Utilizadas
- **Frontend**: React 18, TailwindCSS, Lucide Icons
- **Base de Datos**: Trickle Database (MongoDB-compatible)
- **Almacenamiento**: localStorage para carrito
- **Imágenes**: Unsplash (assets documentados en trickle/assets)

## Estado Actual
- ✅ Estructura base completa
- ✅ Sistema de navegación funcional
- ✅ Catálogo de productos con base de datos
- ✅ Carrito de compras con persistencia
- ✅ Diseño responsivo
- ✅ Manejo de errores

## Próximas Funcionalidades
- Sistema de autenticación de usuarios
- Proceso de checkout y pagos
- Gestión de pedidos
- Panel administrativo
- Filtros avanzados por precio y características