import React, { useReducer } from 'react';

// 1. Định nghĩa state ban đầu
const initialState = { count: 0 };

// 2. Định nghĩa hàm reducer để xử lý các action
function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'RESET':
      return { count: 0 };
    default:
      return state;
  }
}

function CounterReducer() {
  // 3. Khởi tạo useReducer
  const [state, dispatch] = useReducer(counterReducer, initialState);

  return (
    <div style={{ textAlign: 'center', margin: '20px' }}>
      <h3 style={{ fontSize: '24px' }}>Count: {state.count}</h3>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
        <button 
          onClick={() => dispatch({ type: 'INCREMENT' })}
          style={{ padding: '10px 20px', fontSize: '18px', cursor: 'pointer' }}
        >
          +
        </button>
        <button 
          onClick={() => dispatch({ type: 'DECREMENT' })}
          style={{ padding: '10px 20px', fontSize: '18px', cursor: 'pointer' }}
        >
          -
        </button>
        <button 
          onClick={() => dispatch({ type: 'RESET' })}
          style={{ padding: '10px 20px', fontSize: '18px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none' }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default CounterReducer;