function NavigationSidebar({ isOpen, onClose }) {
  try {
    const menuCategories = [
      {
        title: 'Computadoras',
        icon: 'cpu',
        subcategories: [
          { name: 'Laptops', href: 'index.html' },
          { name: 'PC de Escritorio', href: 'index.html' },
          { name: 'All-in-One', href: 'index.html' },
          { name: 'Workstations', href: 'index.html' }
        ]
      },
        {
          title: 'Accesorios',
          icon: 'usb',
          subcategories: [
            { name: 'Electrónica General', href: 'electronica.html' },
            { name: 'Monitores', href: 'monitores.html' },
            { name: 'Teclados', href: 'teclados.html' },
            { name: 'Mouse', href: 'mouse.html' },
            { name: 'Bocinas', href: 'bocinas.html' }
          ]
        },
      {
        title: 'Gamer',
        icon: 'gamepad-2',
        subcategories: [
          { name: 'PC Gaming', href: 'index.html' },
          { name: 'Laptops Gaming', href: 'index.html' },
          { name: 'Sillas Gamer', href: 'electronica.html' },
          { name: 'Streaming', href: 'electronica.html' }
        ]
      }
    ];

    const [expandedCategory, setExpandedCategory] = React.useState(null);

    const toggleCategory = (categoryTitle) => {
      setExpandedCategory(
        expandedCategory === categoryTitle ? null : categoryTitle
      );
    };

    return (
      <>
        {/* Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={onClose}
          />
        )}

        {/* Sidebar */}
        <div
          className={`fixed top-0 left-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 z-50 ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          data-name="navigation-sidebar"
          data-file="components/NavigationSidebar.js"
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

            {/* Navigation Menu */}
            <div className="flex-1 overflow-y-auto p-4">
              <nav className="space-y-2">
                {menuCategories.map((category, index) => (
                  <div key={index} className="border-b border-gray-100 pb-2 mb-2">
                    <button
                      onClick={() => toggleCategory(category.title)}
                      className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-[var(--secondary-color)] transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`icon-${category.icon} text-lg text-[var(--primary-color)]`}></div>
                        <span className="font-medium text-[var(--text-primary)]">{category.title}</span>
                      </div>
                      <div className={`icon-chevron-down text-sm text-[var(--text-secondary)] transform transition-transform ${
                        expandedCategory === category.title ? 'rotate-180' : ''
                      }`}></div>
                    </button>

                    {/* Subcategories */}
                    {expandedCategory === category.title && (
                      <div className="mt-2 ml-8 space-y-1">
                        {category.subcategories.map((sub, subIndex) => (
                          <a
                            key={subIndex}
                            href={sub.href}
                            className="block p-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:bg-gray-50 rounded transition-colors"
                            onClick={onClose}
                          >
                            {sub.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>

            {/* Footer */}
            <div className="border-t border-[var(--border-color)] p-4">
              <div className="text-center text-sm text-[var(--text-secondary)]">
                <p>© 2025 TechStore</p>
                <p>Encuentra todo en tecnología</p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error('NavigationSidebar component error:', error);
    return null;
  }
}