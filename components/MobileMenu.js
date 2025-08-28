function MobileMenu({ isOpen, onClose }) {
  try {
    const menuItems = [
      { label: 'Inicio', icon: 'home', href: 'index.html' },
      { label: 'Electrónica', icon: 'zap', href: 'electronica.html' },
      { label: 'Monitores', icon: 'monitor', href: 'monitores.html' },
      { label: 'Teclados', icon: 'keyboard', href: 'teclados.html' },
      { label: 'Mouse', icon: 'mouse', href: 'mouse.html' },
      { label: 'Bocinas', icon: 'volume-2', href: 'bocinas.html' },
      { label: 'Ofertas', icon: 'tag', href: '#' },
    ];

    return (
      <>
        {/* Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={onClose}
          />
        )}

        {/* Menu */}
        <div
          className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl transform transition-transform duration-300 z-50 ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          data-name="mobile-menu"
          data-file="components/MobileMenu.js"
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                  <div className="icon-cpu text-lg text-white"></div>
                </div>
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">TechStore</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                <div className="icon-x text-xl text-[var(--text-primary)]"></div>
              </button>
            </div>

            {/* Menu Items */}
            <nav className="flex-1 p-4">
              <ul className="space-y-2">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <a
                      href={item.href}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-[var(--secondary-color)] transition-colors"
                      onClick={(e) => {
                        if (item.href !== '#') {
                          window.location.href = item.href;
                        }
                        onClose();
                      }}
                    >
                      <div className={`icon-${item.icon} text-lg text-[var(--text-secondary)]`}></div>
                      <span className="text-[var(--text-primary)]">{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Footer */}
            <div className="border-t border-[var(--border-color)] p-4">
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-[var(--secondary-color)]">
                <div className="icon-user text-lg text-[var(--text-secondary)]"></div>
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">Mi Cuenta</p>
                  <p className="text-xs text-[var(--text-secondary)]">Iniciar sesión</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error('MobileMenu component error:', error);
    return null;
  }
}