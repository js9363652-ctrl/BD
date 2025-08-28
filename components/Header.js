function Header({ searchTerm, setSearchTerm, cartItemsCount, onCartClick, onMenuClick, onProfileClick, currentUser }) {
  try {
    return (
      <header className="bg-white shadow-sm border-b border-[var(--border-color)]" data-name="header" data-file="components/Header.js">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Left side - Logo and hamburger menu */}
            <div className="flex items-center space-x-4">
              <button
                onClick={onMenuClick}
                className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                <div className="icon-menu text-xl text-[var(--text-primary)]"></div>
              </button>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                  <div className="icon-cpu text-lg text-white"></div>
                </div>
                <h1 className="text-xl font-bold text-[var(--text-primary)]">TechStore</h1>
              </div>
            </div>

            {/* Center - Search bar (hidden on mobile) */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <div className="icon-search text-lg text-[var(--text-secondary)]"></div>
                </div>
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                />
              </div>
            </div>

            {/* Right side - Icons */}
            <div className="flex items-center space-x-4">
              {/* Navigation menu icon */}
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('toggleNavSidebar'))}
                className="p-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                <div className="icon-layers text-xl text-[var(--text-primary)]"></div>
              </button>

              {/* Mobile search icon */}
              <button className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors">
                <div className="icon-search text-xl text-[var(--text-primary)]"></div>
              </button>

              {/* User profile */}
              <button 
                onClick={onProfileClick}
                className="relative p-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                <div className="icon-user text-xl text-[var(--text-primary)]"></div>
                {currentUser && (
                  <span className="absolute -top-1 -right-1 bg-green-500 w-3 h-3 rounded-full"></span>
                )}
              </button>

              {/* Shopping cart */}
              <button
                onClick={onCartClick}
                className="relative p-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                <div className="icon-shopping-cart text-xl text-[var(--text-primary)]"></div>
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[var(--primary-color)] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile search bar */}
          <div className="md:hidden pb-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <div className="icon-search text-lg text-[var(--text-secondary)]"></div>
              </div>
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}