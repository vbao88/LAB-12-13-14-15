import React, { useState } from 'react';

function DragDropList() {
  const [items, setItems] = useState(['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5']);
  const [draggingItem, setDraggingItem] = useState(null);

  const handleDragStart = (index) => {
    setDraggingItem(index);
  };

  const handleDragEnter = (index) => {
    if (draggingItem === null) return;
    
    const newItems = [...items];
    const draggedItemContent = newItems[draggingItem];
    
    newItems.splice(draggingItem, 1);
    newItems.splice(index, 0, draggedItemContent);
    
    setDraggingItem(index);
    setItems(newItems);
  };

  const handleDragEnd = () => {
    setDraggingItem(null);
  };

  return (
    <div style={{ margin: '20px' }}>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {items.map((item, index) => (
          <li
            key={index}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragEnter={() => handleDragEnter(index)}
            onDragEnd={handleDragEnd}
            onDragOver={(e) => e.preventDefault()}
            style={{
              padding: '10px 15px',
              margin: '5px 0',
              backgroundColor: draggingItem === index ? '#495057' : '#343a40',
              color: 'white',
              cursor: 'grab',
              width: '200px',
              opacity: draggingItem === index ? 0.5 : 1,
              borderRadius: '4px'
            }}
          >
            • {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DragDropList;