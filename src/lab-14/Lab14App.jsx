import React from 'react';
import { ThemeProvider } from './ThemeContext';
import ThemeComponent from './ThemeComponent';
import { CartProvider } from './CartContext';
import DishesList from './DishesList';
import Cart from './Cart';

function Lab14App() {
  return (
    <div style={{ padding: '20px', backgroundColor: '#fdfdfd', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Nội dung Lab 14: useContext</h2>

      <hr />
      <h3>Bài 1: Theme Switcher</h3>
      {/* Cần bọc ThemeComponent bằng ThemeProvider */}
      <ThemeProvider>
        <ThemeComponent />
      </ThemeProvider>

      <hr />
      <h3>Bài 2: Simple Cart Application</h3>
      {/* Cần bọc các phần liên quan đến giỏ hàng bằng CartProvider */}
      <CartProvider>
        <DishesList />
        <Cart />
      </CartProvider>

    </div>
  );
}

export default Lab14App;