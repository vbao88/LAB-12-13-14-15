import React, { useState } from 'react';
import UserPosts from './UserPosts';
import CountdownTimer from './CountdownTimer';
import WindowSize from './WindowSize';
import ValidatedInput from './ValidatedInput';

function Lab13App() {
  // State dùng để test chức năng đổi user ID cho Bài 1
  const [userId, setUserId] = useState(1);

  // Hàm validate mẫu cho Bài 4 (yêu cầu chuỗi rỗng hoặc phải dài hơn 4 ký tự)
  const checkLength = (text) => text.length === 0 || text.length >= 5;

  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f8ff', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Nội dung Lab 13: useEffect</h2>

      <hr />
      <h3>Bài 1: Data Fetching (User Posts)</h3>
      <div style={{ marginBottom: '10px' }}>
        <label>Nhập User ID (1 - 10) để đổi dữ liệu: </label>
        <input 
          type="number" 
          value={userId} 
          onChange={(e) => setUserId(Number(e.target.value) || 1)}
          min="1" max="10"
          style={{ padding: '5px', width: '60px' }}
        />
      </div>
      <div style={{ maxHeight: '250px', overflowY: 'auto', border: '1px solid #ccc', padding: '15px', backgroundColor: '#fff' }}>
        <UserPosts userId={userId} />
      </div>

      <hr />
      <h3>Bài 2: Countdown Timer</h3>
      <CountdownTimer initialValue={10} />

      <hr />
      <h3>Bài 3: Window Resize Listener</h3>
      {/* Bạn thử kéo thu nhỏ/phóng to cửa sổ trình duyệt để xem số thay đổi nhé */}
      <WindowSize />

      <hr />
      <h3>Bài 4: Form Input Validation</h3>
      <ValidatedInput 
        validationFunction={checkLength} 
        errorMessage="Lỗi: Dữ liệu nhập vào phải có ít nhất 5 ký tự!" 
      />
    </div>
  );
}

export default Lab13App;