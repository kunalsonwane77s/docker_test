import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [status, setStatus] = useState('Connecting to backend...');
  const [users, setUsers] = useState([]);
  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const rootRes = await axios.get(apiUrl);
        setStatus(rootRes.data.message);

        const usersRes = await axios.get(`${apiUrl}/api/users`);
        setUsers(usersRes.data);
      } catch (error) {
        setStatus('Error connecting to backend: ' + error.message);
      }
    };

    fetchData();
  }, [apiUrl]);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>MERN Docker Test</h1>
      <h2>Backend Status:</h2>
      <p style={{ color: status.includes('Error') ? 'red' : 'green' }}>{status}</p>
      
      <h2>Users:</h2>
      {users.length > 0 ? (
        <ul>
          {users.map((user, index) => (
            <li key={index}>{user.name} ({user.email})</li>
          ))}
        </ul>
      ) : (
        <p>No users found or loading...</p>
      )}
    </div>
  );
}

export default App;
