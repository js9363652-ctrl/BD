function LoginModal({ isOpen, onClose, onLogin }) {
  try {
    const [formData, setFormData] = React.useState({
      username: '',
      password: ''
    });
    const [error, setError] = React.useState('');

    // Predefined users
    const users = [
      {
        id: 1,
        username: 'oso de peluche',
        password: 'Temporal#123',
        firstName: 'Oso',
        lastName: 'de Peluche',
        email: 'oso@techstore.mx',
        phone: '555-0123',
        address: 'Bosque Encantado 123'
      }
    ];

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
      setError('');
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      
      const user = users.find(u => 
        u.username === formData.username && u.password === formData.password
      );

      if (user) {
        const userData = {
          ...user,
          createdAt: new Date().toISOString()
        };
        onLogin(userData);
        setFormData({ username: '', password: '' });
        setError('');
      } else {
        setError('Usuario o contraseña incorrectos');
      }
    };

    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" data-name="login-modal" data-file="components/LoginModal.js">
        <div className="bg-white rounded-lg w-full max-w-md">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Iniciar Sesión
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-md hover:bg-gray-100 transition-colors"
            >
              <div className="icon-x text-xl text-[var(--text-primary)]"></div>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-4 space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                Usuario *
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                placeholder="Ingresa tu usuario"
                className="w-full px-3 py-2 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                Contraseña *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Ingresa tu contraseña"
                className="w-full px-3 py-2 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg text-sm">
              <p className="font-medium mb-1">Usuario de prueba:</p>
              <p>Usuario: oso de peluche</p>
              <p>Contraseña: Temporal#123</p>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 btn-secondary"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 btn-primary"
              >
                Iniciar Sesión
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LoginModal component error:', error);
    return null;
  }
}