import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

function ThemeComponent() {
  const { theme, toggleTheme, themeName } = useContext(ThemeContext);

  return (
    <div style={{ 
      background: theme.background, 
      color: theme.foreground, 
      padding: '30px', 
      textAlign: 'center',
      borderRadius: '8px',
      border: '1px solid #ccc'
    }}>
      <button 
        onClick={toggleTheme}
        style={{
          padding: '10px 20px',
          fontSize: '24px',
          cursor: 'pointer',
          backgroundColor: themeName === 'light' ? '#e0e0e0' : '#8be9fd',
          border: '2px solid black',
          color: 'black',
          boxShadow: '2px 2px 0px black'
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default ThemeComponent;