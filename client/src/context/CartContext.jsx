// client/src/context/CartContext.jsx
import React, { createContext, useState } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Función para AÑADIR un producto al carrito
  const addToCart = (product) => {
    // Buscamos si el producto ya existe en el carrito
    const exist = cartItems.find((item) => item.id === product.id);
    if (exist) {
      // Si existe, solo incrementamos la cantidad
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id ? { ...exist, qty: exist.qty + 1 } : item
        )
      );
    } else {
      // Si no existe, lo añadimos al carrito con cantidad 1
      setCartItems([...cartItems, { ...product, qty: 1 }]);
    }
    toast.success(`${product.nombre_plato} añadido al pedido!`);
  };

  // Función para QUITAR un producto del carrito
  const removeFromCart = (product) => {
    const exist = cartItems.find((item) => item.id === product.id);
    if (exist.qty === 1) {
      // Si solo queda uno, lo eliminamos del array
      setCartItems(cartItems.filter((item) => item.id !== product.id));
    } else {
      // Si hay más de uno, decrementamos la cantidad
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id ? { ...exist, qty: exist.qty - 1 } : item
        )
      );
    }
  };

  // Función para LIMPIAR el carrito
  const clearCart = () => {
    setCartItems([]);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export { CartContext, CartProvider };