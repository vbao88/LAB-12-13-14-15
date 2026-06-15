import React, { useState } from 'react';

// Import đầy đủ các file quản lý của từng Lab

import Lab12App from './lab-12/Lab12App';
import Lab13App from './lab-13/Lab13App';
import Lab14App from './lab-14/Lab14App';
import Lab15App from './lab-15/Lab15App';

function App() {
  const [activeLab, setActiveLab] = useState('lab12');

  // Hàm render nội dung tùy theo Lab đang chọn
  const renderContent = () => {
    switch (activeLab) {
      case 'lab12':
        return <Lab12App />;
      case 'lab13':
        return <Lab13App />;
      case 'lab14':
        return <Lab14App />;
      case 'lab15':
        return <Lab15App />;
      default:
        return <Lab12App />;
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '900px', margin: '0 auto', paddingBottom: '50px' }}>
      
      {/* KHU VỰC MENU ĐIỀU HƯỚNG */}
      <div style={{ 
        display: 'flex', 
        gap: '10px', 
        padding: '15px', 
        backgroundColor: '#282c34', 
        color: 'white',
        borderRadius: '0 0 8px 8px',
        marginBottom: '20px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        flexWrap: 'wrap'
      }}>
        <strong style={{ alignSelf: 'center', marginRight: '10px' }}>Danh sách bài Lab:</strong>
        
        <button 
          onClick={() => setActiveLab('lab12')}
          style={{ 
            padding: '8px 16px', 
            cursor: 'pointer', 
            fontWeight: activeLab === 'lab12' ? 'bold' : 'normal',
            backgroundColor: activeLab === 'lab12' ? '#61dafb' : '#fff',
            color: activeLab === 'lab12' ? '#000' : '#333',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Lab 12 (useState)
        </button>

        <button 
          onClick={() => setActiveLab('lab13')}
          style={{ 
            padding: '8px 16px', 
            cursor: 'pointer', 
            fontWeight: activeLab === 'lab13' ? 'bold' : 'normal',
            backgroundColor: activeLab === 'lab13' ? '#61dafb' : '#fff',
            color: activeLab === 'lab13' ? '#000' : '#333',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Lab 13 (useEffect)
        </button>

        <button 
          onClick={() => setActiveLab('lab14')}
          style={{ 
            padding: '8px 16px', 
            cursor: 'pointer', 
            fontWeight: activeLab === 'lab14' ? 'bold' : 'normal',
            backgroundColor: activeLab === 'lab14' ? '#61dafb' : '#fff',
            color: activeLab === 'lab14' ? '#000' : '#333',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Lab 14 (useContext)
        </button>

        <button 
          onClick={() => setActiveLab('lab15')}
          style={{ 
            padding: '8px 16px', 
            cursor: 'pointer', 
            fontWeight: activeLab === 'lab15' ? 'bold' : 'normal',
            backgroundColor: activeLab === 'lab15' ? '#61dafb' : '#fff',
            color: activeLab === 'lab15' ? '#000' : '#333',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Lab 15 (useReducer)
        </button>
      </div>

      {/* KHU VỰC HIỂN THỊ NỘI DUNG TƯƠNG ỨNG */}
      <div>
        {renderContent()}
      </div>

    </div>
  );
}

export default App;