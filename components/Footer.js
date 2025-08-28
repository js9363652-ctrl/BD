function Footer() {
  try {
    return (
      <footer className="bg-[var(--text-primary)] text-white mt-16" data-name="footer" data-file="components/Footer.js">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Store Info */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                  <div className="icon-cpu text-lg text-white"></div>
                </div>
                <h3 className="text-xl font-bold">TechStore</h3>
              </div>
              <p className="text-gray-300 text-sm mb-4">
                Tu tienda especializada en equipos de cómputo y tecnología. 
                Más de 15 años brindando las mejores soluciones tecnológicas.
              </p>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <div className="icon-map-pin text-base"></div>
                  <span>Av. Tecnología 1234, Col. Centro<br />Ciudad de México, CP 06000</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="icon-phone text-base"></div>
                  <span>(55) 1234-5678</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="icon-mail text-base"></div>
                  <span>info@techstore.mx</span>
                </div>
              </div>
            </div>

            {/* Store Hours */}
            <div>
              <h4 className="font-semibold mb-4">Horarios</h4>
              <div className="space-y-1 text-sm text-gray-300">
                <div className="flex justify-between">
                  <span>Lun - Vie:</span>
                  <span>9:00 - 19:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábado:</span>
                  <span>9:00 - 17:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Domingo:</span>
                  <span>10:00 - 15:00</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4">Servicios</h4>
              <ul className="space-y-1 text-sm text-gray-300">
                <li>• Venta de equipos</li>
                <li>• Soporte técnico</li>
                <li>• Reparaciones</li>
                <li>• Garantías extendidas</li>
                <li>• Instalación a domicilio</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 TechStore. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}