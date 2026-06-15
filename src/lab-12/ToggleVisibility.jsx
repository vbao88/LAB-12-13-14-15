import React, { useState } from 'react';

function ToggleVisibility() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div style={{ textAlign: 'center', margin: '20px' }}>
      <button 
        onClick={() => setIsVisible(!isVisible)}
        style={{ padding: '10px 20px', fontSize: '16px' }}
      >
        {isVisible ? 'Hide' : 'Show'}
      </button>
      {isVisible && <h2 style={{ marginTop: '20px' }}>Toggle me!</h2>}
    </div>
  );
}

export default ToggleVisibility;