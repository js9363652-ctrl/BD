function ProductCard({ product, onAddToCart }) {
  try {
    const formatPrice = (price) => {
      return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN'
      }).format(price);
    };

    return (
      <div className="card hover:shadow-md transition-shadow duration-200" data-name="product-card" data-file="components/ProductCard.js">
        <div className="aspect-w-16 aspect-h-9 mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover rounded-md"
          />
        </div>
        
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-semibold text-[var(--text-primary)] line-clamp-2">
              {product.name}
            </h3>
            {product.inStock ? (
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                Disponible
              </span>
            ) : (
              <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                Agotado
              </span>
            )}
          </div>
          
          <p className="text-sm text-[var(--text-secondary)] line-clamp-2">
            {product.description}
          </p>
          
          <div className="flex items-center space-x-2">
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
              {product.category}
            </span>
            <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
              {product.brand}
            </span>
          </div>
          
          <div className="flex items-center justify-between pt-2">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-[var(--primary-color)]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-[var(--text-secondary)] line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            
            <button
              onClick={() => onAddToCart(product)}
              disabled={!product.inStock}
              className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                product.inStock
                  ? 'btn-primary hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <div className="icon-shopping-cart text-lg"></div>
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProductCard component error:', error);
    return null;
  }
}