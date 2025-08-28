// User management utilities
const UserManager = {
  STORAGE_KEY: 'techstore-user',

  getCurrentUser: () => {
    try {
      const user = localStorage.getItem(UserManager.STORAGE_KEY);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error loading user from storage:', error);
      return null;
    }
  },

  saveUser: (user) => {
    try {
      localStorage.setItem(UserManager.STORAGE_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user to storage:', error);
    }
  },

  logout: () => {
    try {
      localStorage.removeItem(UserManager.STORAGE_KEY);
    } catch (error) {
      console.error('Error removing user from storage:', error);
    }
  },

  isLoggedIn: () => {
    return UserManager.getCurrentUser() !== null;
  }
};