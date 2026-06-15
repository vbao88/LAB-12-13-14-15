import React, { useContext } from 'react';
import { CartContext } from './CartContext';

function Cart() {
  const { cartItems, removeFromCart, clearCart, totalItems, totalValue } = useContext(CartContext);

  return (
    <div style={{ marginTop: '20px', padding: '15px', border: '2px dashed #007bff', borderRadius: '8px', backgroundColor: '#f8f9fa' }}>
      <h4>Your Cart</h4>
      <p><strong>Total Items:</strong> {totalItems}</p>
      <p><strong>Total Value:</strong> ${totalValue}</p>
      
      <button 
        onClick={clearCart} 
        disabled={cartItems.length === 0}
        style={{ padding: '5px 10px', marginBottom: '15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '3px', cursor: cartItems.length === 0 ? 'not-allowed' : 'pointer' }}
      >
        Clear Cart
      </button>

      <ul style={{ paddingLeft: '20px', margin: 0 }}>
        {cartItems.map((item, index) => (
          <li key={index} style={{ marginBottom: '10px' }}>
            {item.name} - ${item.price}
            <button 
              onClick={() => removeFromCart(index)}
              style={{ marginLeft: '10px', padding: '2px 6px', backgroundColor: '#ffc107', border: 'none', borderRadius: '3px', cursor: 'pointer' }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      {cartItems.length === 0 && <p style={{ fontStyle: 'italic', color: '#888' }}>Cart is empty.</p>}
    </div>
  );
}

export default Cart;