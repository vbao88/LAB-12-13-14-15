import React, { useState } from 'react';

function SearchFilter() {
  const [searchQuery, setSearchQuery] = useState('');
  const items = ['Apple', 'Banana', 'Orange', 'Mango', 'Pineapple', 'Grapes'];

  const filteredItems = items.filter(item => 
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ margin: '20px' }}>
      <input
        type="text"
        placeholder="Search items..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ padding: '10px', fontSize: '16px', marginBottom: '10px' }}
      />
      <ul style={{ paddingLeft: '20px' }}>
        {filteredItems.map((item, index) => (
          <li key={index} style={{ marginBottom: '5px', fontSize: '16px' }}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default SearchFilter;