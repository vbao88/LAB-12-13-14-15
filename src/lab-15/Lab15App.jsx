import React from 'react';
import CounterReducer from './CounterReducer';
import QuestionBank from './QuestionBank';

function Lab15App() {
  return (
    <div style={{ padding: '20px', backgroundColor: '#fafafa', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Nội dung Lab 15: useReducer</h2>

      <hr />
      <h3>Bài 1: Counter using useReducer</h3>
      <CounterReducer />

      <hr />
      <h3>Bài 2: Question Bank (Quiz App)</h3>
      <QuestionBank />

    </div>
  );
}

export default Lab15App;