import React from 'react';

// Import 7 bài tập nằm cùng thư mục Lab12
import Counter from './Counter';
import ControlledInput from './ControlledInput';
import ToggleVisibility from './ToggleVisibility';
import TodoList from './TodoList';
import ColorSwitcher from './ColorSwitcher';
import SearchFilter from './SearchFilter';
import DragDropList from './DragDropList';

function Lab12App() {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Nội dung Lab 12: useState</h2>
      
      <hr />
      <h3>Bài 1: Counter</h3>
      <Counter />

      <hr />
      <h3>Bài 2: Controlled Input</h3>
      <ControlledInput />

      <hr />
      <h3>Bài 3: Toggle Visibility</h3>
      <ToggleVisibility />

      <hr />
      <h3>Bài 4: Todo List</h3>
      <TodoList />

      <hr />
      <h3>Bài 5: Color Switcher</h3>
      <ColorSwitcher />

      <hr />
      <h3>Bài 6: Search Filter</h3>
      <SearchFilter />

      <hr />
      <h3>Bài 7: Drag and Drop List</h3>
      <DragDropList />
    </div>
  );
}

export default Lab12App;