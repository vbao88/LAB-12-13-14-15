import React, { useState } from 'react';

function ColorSwitcher() {
  const [color, setColor] = useState('');

  return (
    <div style={{ margin: '20px' }}>
      <select 
        onChange={(e) => setColor(e.target.value)} 
        value={color}
        style={{ padding: '10px', fontSize: '16px', marginBottom: '10px' }}
      >
        <option value="" disabled>Select a color</option>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="yellow">Yellow</option>
      </select>
      
      <div style={{ 
        width: '150px', 
        height: '150px', 
        backgroundColor: color || 'transparent',
        border: '1px solid #ccc'
      }}></div>
    </div>
  );
}

export default ColorSwitcher;