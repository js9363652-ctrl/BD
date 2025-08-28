class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Algo salió mal</h1>
            <p className="text-gray-600 mb-4">Lo sentimos, ocurrió un error inesperado.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Recargar Página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [products, setProducts] = React.useState([]);
    const [filteredProducts, setFilteredProducts] = React.useState([]);
    const [searchTerm, setSearchTerm] = React.useState('');
    const [cartItems, setCartItems] = React.useState([]);
    const [isCartOpen, setIsCartOpen] = React.useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
    const [isNavSidebarOpen, setIsNavSidebarOpen] = React.useState(false);
    const [currentUser, setCurrentUser] = React.useState(null);
    const [isProfileOpen, setIsProfileOpen] = React.useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = React.useState(false);
    const [isRegisterModalOpen, setIsRegisterModalOpen] = React.useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = React.useState(false);

    React.useEffect(() => {
      loadProducts();
      loadCartFromStorage();
      loadCurrentUser();

      // Listen for navigation sidebar toggle
      const handleNavToggle = () => {
        setIsNavSidebarOpen(true);
      };
      
      window.addEventListener('toggleNavSidebar', handleNavToggle);
      
      return () => {
        window.removeEventListener('toggleNavSidebar', handleNavToggle);
      };
    }, []);

    React.useEffect(() => {
      if (searchTerm) {
        const filtered = products.filter(product =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredProducts(filtered);
      } else {
        setFilteredProducts(products);
      }
    }, [searchTerm, products]);

    const loadProducts = async () => {
      try {
        const productList = await getProducts();
        setProducts(productList);
        setFilteredProducts(productList);
      } catch (error) {
        console.error('Error loading products:', error);
      }
    };

    const loadCartFromStorage = () => {
      const savedCart = localStorage.getItem('techstore-cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    };

    const addToCart = (product) => {
      const existingItem = cartItems.find(item => item.id === product.id);
      let updatedCart;
      
      if (existingItem) {
        updatedCart = cartItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedCart = [...cartItems, { ...product, quantity: 1 }];
      }
      
      setCartItems(updatedCart);
      localStorage.setItem('techstore-cart', JSON.stringify(updatedCart));
    };

    const removeFromCart = (productId) => {
      const updatedCart = cartItems.filter(item => item.id !== productId);
      setCartItems(updatedCart);
      localStorage.setItem('techstore-cart', JSON.stringify(updatedCart));
    };

    const updateQuantity = (productId, newQuantity) => {
      if (newQuantity === 0) {
        removeFromCart(productId);
        return;
      }
      
      const updatedCart = cartItems.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      );
      setCartItems(updatedCart);
      localStorage.setItem('techstore-cart', JSON.stringify(updatedCart));
    };

    const getTotalPrice = () => {
      return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const loadCurrentUser = () => {
      const savedUser = localStorage.getItem('techstore-user');
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
    };

    const handleCheckout = () => {
      if (!currentUser) {
        setIsRegisterModalOpen(true);
      } else {
        setIsCartOpen(false);
        setIsPaymentModalOpen(true);
      }
    };

    const handleUserRegister = (userData) => {
      const newUser = {
        id: Date.now().toString(),
        ...userData,
        createdAt: new Date().toISOString()
      };
      
      localStorage.setItem('techstore-user', JSON.stringify(newUser));
      setCurrentUser(newUser);
      setIsRegisterModalOpen(false);
      
      // Proceder con el pago después del registro
      setTimeout(() => {
        setIsPaymentModalOpen(true);
      }, 500);
    };

    const handleLogin = (userData) => {
      localStorage.setItem('techstore-user', JSON.stringify(userData));
      setCurrentUser(userData);
      setIsLoginModalOpen(false);
    };

    const handleLogout = () => {
      localStorage.removeItem('techstore-user');
      setCurrentUser(null);
      setIsProfileOpen(false);
    };

    return (
      <div className="min-h-screen bg-[var(--secondary-color)]" data-name="ecommerce-app" data-file="app.js">
        <Header 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          cartItemsCount={cartItems.reduce((total, item) => total + item.quantity, 0)}
          onCartClick={() => setIsCartOpen(true)}
          onMenuClick={() => setIsMobileMenuOpen(true)}
          onProfileClick={() => currentUser ? setIsProfileOpen(true) : setIsLoginModalOpen(true)}
          currentUser={currentUser}
        />
        
        <main className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
              Equipos de Cómputo
            </h1>
            <p className="text-[var(--text-secondary)]">
              Encuentra los mejores equipos y accesorios de tecnología
            </p>
          </div>

          <Carousel />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && searchTerm && (
            <div className="text-center py-12">
              <div className="icon-search text-4xl text-[var(--text-secondary)] mb-4"></div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
                No se encontraron productos
              </h3>
              <p className="text-[var(--text-secondary)]">
                Intenta con otros términos de búsqueda
              </p>
            </div>
          )}
        </main>

        <CartSidebar
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          totalPrice={getTotalPrice()}
          onCheckout={handleCheckout}
        />

        <MobileMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        <NavigationSidebar
          isOpen={isNavSidebarOpen}
          onClose={() => setIsNavSidebarOpen(false)}
        />

        <UserProfile
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
          user={currentUser}
          onLogout={handleLogout}
        />

        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onLogin={handleLogin}
        />

        <RegisterModal
          isOpen={isRegisterModalOpen}
          onClose={() => setIsRegisterModalOpen(false)}
          onRegister={handleUserRegister}
        />

        <PaymentModal
          isOpen={isPaymentModalOpen}
          onClose={() => setIsPaymentModalOpen(false)}
          totalAmount={getTotalPrice()}
          cartItems={cartItems}
          user={currentUser}
        />

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);