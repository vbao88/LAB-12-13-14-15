import React, { useContext } from 'react';
import { CartContext } from './CartContext';

const dishesData = [
  { id: 0, name: "Uthappizza", price: "4.99", description: "A unique combination of Indian Uthappam and Italian pizza..." },
  { id: 1, name: "Zucchipakoda", price: "1.99", description: "Deep fried Zucchini coated with mildly spiced Chickpea flour batter..." },
  { id: 2, name: "Vadonut", price: "1.99", description: "A quintessential ConFusion experience, is it a vada or is it a donut?" },
  { id: 3, name: "ElaiCheese Cake", price: "2.99", description: "A delectable, semi-sweet New York Style Cheese Cake..." }
];

function DishesList() {
  const { addToCart } = useContext(CartContext);

  return (
    <div>
      <h4>Menu</h4>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        {dishesData.map((dish) => (
          <div key={dish.id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '5px', backgroundColor: '#fff' }}>
            <h5 style={{ margin: '0 0 5px 0' }}>{dish.name} - ${dish.price}</h5>
            <p style={{ fontSize: '12px', color: '#666', margin: '0 0 10px 0' }}>{dish.description}</p>
            <button 
              onClick={() => addToCart(dish)}
              style={{ padding: '5px 10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DishesList;