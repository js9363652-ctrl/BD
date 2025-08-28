function CartSidebar({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, totalPrice, onCheckout }) {
  try {
    const formatPrice = (price) => {
      return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN'
      }).format(price);
    };

    return (
      <>
        {/* Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={onClose}
          />
        )}

        {/* Sidebar */}
        <div
          className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-xl transform transition-transform duration-300 z-50 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          data-name="cart-sidebar"
          data-file="components/CartSidebar.js"
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Carrito de Compras
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                <div className="icon-x text-xl text-[var(--text-primary)]"></div>
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-8">
                  <div className="icon-shopping-cart text-4xl text-[var(--text-secondary)] mb-4"></div>
                  <p className="text-[var(--text-secondary)]">Tu carrito está vacío</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex items-center space-x-3 p-3 border border-[var(--border-color)] rounded-lg">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-[var(--text-primary)] truncate">
                          {item.name}
                        </h4>
                        <p className="text-sm text-[var(--primary-color)] font-semibold">
                          {formatPrice(item.price)}
                        </p>
                        
                        <div className="flex items-center space-x-2 mt-2">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                          >
                            <div className="icon-minus text-xs"></div>
                          </button>
                          
                          <span className="text-sm font-medium w-8 text-center">
                            {item.quantity}
                          </span>
                          
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                          >
                            <div className="icon-plus text-xs"></div>
                          </button>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1 text-red-500 hover:text-red-700 transition-colors"
                      >
                        <div className="icon-trash-2 text-sm"></div>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-[var(--border-color)] p-4 space-y-4">
                <div className="flex items-center justify-between text-lg font-semibold">
                  <span>Total:</span>
                  <span className="text-[var(--primary-color)]">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                
                <button 
                  onClick={onCheckout}
                  className="w-full btn-primary py-3 text-center"
                >
                  Proceder al Pago
                </button>
              </div>
            )}
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error('CartSidebar component error:', error);
    return null;
  }
}