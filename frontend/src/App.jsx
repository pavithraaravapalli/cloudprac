import { useEffect, useState } from 'react';
import { API_URL } from './services/api';

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/api/users`)
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Frontend Connected to Backend</h1>

      {users.map((user) => (
        <div key={user.id}>
          <p>
            {user.id} - {user.name}
          </p>
        </div>
        ))}
    </div>
  );
}

export default App;