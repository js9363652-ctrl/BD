function UserProfile({ isOpen, onClose, user, onLogout }) {
  try {
    return (
      <>
        {/* Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={onClose}
          />
        )}

        {/* Profile Modal */}
        <div
          className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-xl transform transition-transform duration-300 z-50 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          data-name="user-profile"
          data-file="components/UserProfile.js"
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Mi Perfil
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                <div className="icon-x text-xl text-[var(--text-primary)]"></div>
              </button>
            </div>

            {/* Profile Content */}
            <div className="flex-1 p-4">
              {user ? (
                <div className="space-y-4">
                  <div className="text-center pb-4 border-b border-[var(--border-color)]">
                    <div className="w-16 h-16 bg-[var(--primary-color)] rounded-full flex items-center justify-center mx-auto mb-3">
                      <div className="icon-user text-2xl text-white"></div>
                    </div>
                    <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                      {user.firstName} {user.lastName}
                    </h3>
                    <p className="text-[var(--text-secondary)]">{user.email}</p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-[var(--text-secondary)]">Teléfono</label>
                      <p className="text-[var(--text-primary)]">{user.phone}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[var(--text-secondary)]">Dirección</label>
                      <p className="text-[var(--text-primary)]">{user.address}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[var(--text-secondary)]">Miembro desde</label>
                      <p className="text-[var(--text-primary)]">
                        {new Date(user.createdAt).toLocaleDateString('es-MX')}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-color)]">
                    <button
                      onClick={onLogout}
                      className="w-full btn-secondary text-red-600 hover:bg-red-50"
                    >
                      Cerrar Sesión
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="icon-user text-4xl text-[var(--text-secondary)] mb-4"></div>
                  <p className="text-[var(--text-secondary)] mb-4">
                    No has iniciado sesión
                  </p>
                  <button
                    onClick={onClose}
                    className="btn-primary"
                  >
                    Iniciar Sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error('UserProfile component error:', error);
    return null;
  }
}