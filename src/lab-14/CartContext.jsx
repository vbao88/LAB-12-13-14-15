import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Thêm món vào giỏ
  const addToCart = (dish) => {
    setCartItems([...cartItems, dish]);
  };

  // Xóa món khỏi giỏ theo index
  const removeFromCart = (indexToRemove) => {
    setCartItems(cartItems.filter((_, index) => index !== indexToRemove));
  };

  // Làm sạch giỏ hàng
  const clearCart = () => {
    setCartItems([]);
  };

  // Tính toán tổng phụ
  const totalItems = cartItems.length;
  const totalValue = cartItems.reduce((total, item) => total + parseFloat(item.price), 0).toFixed(2);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, totalItems, totalValue }}>
      {children}
    </CartContext.Provider>
  );
};