// Cart storage utilities
const CartStore = {
  STORAGE_KEY: 'techstore-cart',

  getCart: () => {
    try {
      const cart = localStorage.getItem(CartStore.STORAGE_KEY);
      return cart ? JSON.parse(cart) : [];
    } catch (error) {
      console.error('Error loading cart from storage:', error);
      return [];
    }
  },

  saveCart: (cartItems) => {
    try {
      localStorage.setItem(CartStore.STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  },

  addItem: (product) => {
    try {
      const cart = CartStore.getCart();
      const existingItem = cart.find(item => item.id === product.id);
      
      let updatedCart;
      if (existingItem) {
        updatedCart = cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedCart = [...cart, { ...product, quantity: 1 }];
      }
      
      CartStore.saveCart(updatedCart);
      return updatedCart;
    } catch (error) {
      console.error('Error adding item to cart:', error);
      return CartStore.getCart();
    }
  },

  removeItem: (productId) => {
    try {
      const cart = CartStore.getCart();
      const updatedCart = cart.filter(item => item.id !== productId);
      CartStore.saveCart(updatedCart);
      return updatedCart;
    } catch (error) {
      console.error('Error removing item from cart:', error);
      return CartStore.getCart();
    }
  },

  updateQuantity: (productId, quantity) => {
    try {
      if (quantity === 0) {
        return CartStore.removeItem(productId);
      }
      
      const cart = CartStore.getCart();
      const updatedCart = cart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      );
      
      CartStore.saveCart(updatedCart);
      return updatedCart;
    } catch (error) {
      console.error('Error updating cart quantity:', error);
      return CartStore.getCart();
    }
  },

  clearCart: () => {
    try {
      localStorage.removeItem(CartStore.STORAGE_KEY);
      return [];
    } catch (error) {
      console.error('Error clearing cart:', error);
      return [];
    }
  },

  getTotalPrice: (cartItems) => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  getTotalItems: (cartItems) => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }
};