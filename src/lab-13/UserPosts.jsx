import React, { useState, useEffect } from 'react';

function UserPosts({ userId }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
      const data = await response.json();
      setPosts(data);
    };
    
    fetchData();
  }, [userId]);

  return (
    <div>
      {posts.map((post) => (
        <div key={post.id} style={{ borderBottom: '1px solid #ccc', padding: '10px 0' }}>
          <h4 style={{ margin: '0 0 5px 0' }}>{post.title}</h4>
          <p style={{ margin: 0, fontSize: '14px', color: '#555' }}>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default UserPosts;