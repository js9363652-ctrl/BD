function PaymentModal({ isOpen, onClose, totalAmount, cartItems, user }) {
  try {
    const [paymentData, setPaymentData] = React.useState({
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      cardholderName: ''
    });

    const [isProcessing, setIsProcessing] = React.useState(false);

    const handleChange = (e) => {
      let value = e.target.value;
      
      // Format card number with spaces
      if (e.target.name === 'cardNumber') {
        value = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
        value = value.substring(0, 19); // Limit to 16 digits + 3 spaces
      }
      
      // Limit CVV to 3 digits
      if (e.target.name === 'cvv') {
        value = value.replace(/\D/g, '').substring(0, 3);
      }

      setPaymentData({
        ...paymentData,
        [e.target.name]: value
      });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      setIsProcessing(true);
      
      // Simulate payment processing
      setTimeout(() => {
        setIsProcessing(false);
        alert('¡Pago procesado exitosamente! Tu pedido será enviado pronto.');
        // Clear cart after successful payment
        localStorage.removeItem('techstore-cart');
        onClose();
        window.location.reload(); // Refresh to update cart
      }, 2000);
    };

    const formatPrice = (price) => {
      return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN'
      }).format(price);
    };

    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" data-name="payment-modal" data-file="components/PaymentModal.js">
        <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Información de Pago
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-md hover:bg-gray-100 transition-colors"
            >
              <div className="icon-x text-xl text-[var(--text-primary)]"></div>
            </button>
          </div>

          <div className="p-4 space-y-6">
            {/* Order Summary */}
            <div className="bg-[var(--secondary-color)] p-4 rounded-lg">
              <h3 className="font-semibold mb-3">Resumen del Pedido</h3>
              <div className="space-y-2 text-sm">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.name} x{item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="border-t pt-2 font-semibold flex justify-between">
                  <span>Total:</span>
                  <span className="text-[var(--primary-color)]">{formatPrice(totalAmount)}</span>
                </div>
              </div>
            </div>

            {/* Payment Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                  Número de Tarjeta *
                </label>
                <input
                  type="text"
                  name="cardNumber"
                  value={paymentData.cardNumber}
                  onChange={handleChange}
                  placeholder="1234 5678 9012 3456"
                  required
                  className="w-full px-3 py-2 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                    Mes *
                  </label>
                  <select
                    name="expiryMonth"
                    value={paymentData.expiryMonth}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                  >
                    <option value="">MM</option>
                    {Array.from({length: 12}, (_, i) => i + 1).map(month => (
                      <option key={month} value={month.toString().padStart(2, '0')}>
                        {month.toString().padStart(2, '0')}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                    Año *
                  </label>
                  <select
                    name="expiryYear"
                    value={paymentData.expiryYear}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                  >
                    <option value="">AAAA</option>
                    {Array.from({length: 10}, (_, i) => new Date().getFullYear() + i).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                    CVV *
                  </label>
                  <input
                    type="text"
                    name="cvv"
                    value={paymentData.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    required
                    className="w-full px-3 py-2 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
                  Nombre del Titular *
                </label>
                <input
                  type="text"
                  name="cardholderName"
                  value={paymentData.cardholderName}
                  onChange={handleChange}
                  placeholder="Como aparece en la tarjeta"
                  required
                  className="w-full px-3 py-2 border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                />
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
                  disabled={isProcessing}
                  className="flex-1 btn-primary disabled:opacity-50"
                >
                  {isProcessing ? 'Procesando...' : `Pagar ${formatPrice(totalAmount)}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PaymentModal component error:', error);
    return null;
  }
}