import React, { useState } from 'react';

function ControlledInput() {
  const [text, setText] = useState('');

  return (
    <div style={{ textAlign: 'center', margin: '20px' }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nhập văn bản..."
        style={{ padding: '10px', fontSize: '16px', width: '200px' }}
      />
      <h2 style={{ marginTop: '20px' }}>Input text: {text}</h2>
    </div>
  );
}

export default ControlledInput;