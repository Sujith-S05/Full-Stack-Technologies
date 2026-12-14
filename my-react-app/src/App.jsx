
import { useState } from 'react';

function App() {
  const [page, setPage] = useState('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [user, setUser] = useState('');

  const submitForm = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:5000/${page}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name, email, password })
        }
      );

      const data = await response.json();
      setMessage(data.message);

      if (response.ok && page === 'login') {
        setUser(data.name);
        setPage('dashboard');
      }

      if (response.ok && page === 'register') {
        setPage('login');
        setPassword('');
      }
    } catch {
      setMessage('Cannot connect to server');
    }
  };

  if (page === 'dashboard') {
    return (
      <div style={{ padding: 40 }}>
        <h1>Welcome, {user}!</h1>
        <h2>MyApp Dashboard</h2>
        <button onClick={() => {
          setUser('');
          setPage('login');
          setMessage('');
        }}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: 400,
      margin: '80px auto',
      padding: 25,
      boxShadow: '0 0 10px #ccc'
    }}>
      <h1>MyApp</h1>
      <h2>{page === 'register' ? 'Registration' : 'Login'}</h2>

      <form onSubmit={submitForm}>
        {page === 'register' && (
          <input
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        )}

        <br /><br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          {page === 'register' ? 'Register' : 'Login'}
        </button>
      </form>

      <p>{message}</p>

      <button onClick={() => {
        setPage(page === 'register' ? 'login' : 'register');
        setMessage('');
      }}>
        {page === 'register'
          ? 'Already have an account? Login'
          : 'New user? Register'}
      </button>
    </div>
  );
}

export default App;
