import React, { useState, useEffect } from 'react';

function ValidatedInput({ validationFunction, errorMessage }) {
  const [value, setValue] = useState('');
  const [isValid, setIsValid] = useState(true);

  useEffect(() => {
    setIsValid(validationFunction(value));
  }, [value, validationFunction]);

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Nhập tối thiểu 5 ký tự..."
        style={{ 
          padding: '8px', 
          borderColor: isValid ? '#ccc' : 'red',
          outline: 'none',
          borderWidth: '2px',
          borderStyle: 'solid'
        }}
      />
      {!isValid && <p style={{ color: 'red', marginTop: '5px' }}>{errorMessage}</p>}
    </div>
  );
}

export default ValidatedInput;