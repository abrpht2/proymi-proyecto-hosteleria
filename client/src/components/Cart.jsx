// client/src/components/Cart.jsx
import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

// Este componente ahora está desacoplado del layout, es solo la "lógica" de mostrar el carrito.
const Cart = ({ negocio }) => {
  const { cartItems, addToCart, removeFromCart, clearCart } = useContext(CartContext);
  const total = cartItems.reduce((acc, item) => acc + item.qty * item.precio, 0);

  const handleWhatsAppOrder = () => {
    let message = "¡Hola! Quisiera hacer el siguiente pedido:\n\n";
    cartItems.forEach(item => {
      message += `*${item.qty}x* - ${item.nombre_plato}\n`;
    });
    message += `\n*TOTAL: ${total.toFixed(2)}€*`;
    message += `\n\nPagaré por Bizum al número: *${negocio.numero_bizum || 'Número no especificado'}*`;

    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = negocio.telefono_whatsapp || '691653866';
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    // Usamos clases de Tailwind que se adaptan bien a cualquier contenedor
    <div className="p-4">
      <h2 className="text-2xl font-bold text-gray-900 border-b pb-4">Mi Pedido</h2>
      
      {cartItems.length === 0 ? (
        <p className="text-gray-500 mt-6 text-center">Tu carrito está vacío.</p>
      ) : (
        <>
          <ul className="divide-y divide-gray-200 mt-4 max-h-64 overflow-y-auto">
            {cartItems.map(item => (
              <li key={item.id} className="py-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-800">{item.nombre_plato}</p>
                  <p className="text-sm text-gray-500">{item.qty} × {parseFloat(item.precio).toFixed(2)}€</p>
                </div>
                <div className="flex items-center">
                  <button onClick={() => removeFromCart(item)} className="h-7 w-7 rounded-full text-gray-500 hover:bg-gray-200 flex items-center justify-center transition-colors">-</button>
                  <span className="mx-2 font-medium text-lg">{item.qty}</span>
                  <button onClick={() => addToCart(item)} className="h-7 w-7 rounded-full text-gray-500 hover:bg-gray-200 flex items-center justify-center transition-colors">+</button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t pt-4">
            <div className="flex justify-between items-center">
              <p className="text-lg font-bold text-gray-900">Total</p>
              <p className="text-lg font-bold text-gray-900">{total.toFixed(2)}€</p>
            </div>
          </div>
          
          <div className="mt-6 space-y-2">
            <button
              onClick={handleWhatsAppOrder}
              className="w-full rounded-md bg-green-600 px-4 py-3 text-base font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none transition-colors"
            >
              Hacer Pedido por WhatsApp
            </button>
            <button
              onClick={clearCart}
              className="w-full rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 focus:outline-none transition-colors"
            >
              Vaciar Carrito
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;