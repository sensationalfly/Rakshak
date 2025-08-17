import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminLogin({ onAdminLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Simple demo authentication: username 'admin', password 'admin123'
  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "admin123") {
      onAdminLogin(username);
      navigate('/admin');
    } else {
      setError('Invalid admin credentials.');
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <form className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold mb-6 text-blue-600">Admin Login</h2>
        {error && <div className="mb-4 text-red-600">{error}</div>}
        <input
          type="text"
          placeholder="Username"
          className="w-full mb-4 p-3 rounded border"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 p-3 rounded border"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded w-full font-semibold">
          Login
        </button>
      </form>
    </main>
  );
}

export default AdminLogin;
