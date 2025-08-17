import { Link } from 'react-router-dom';

function Navbar({ isAdmin, onAdminLogout }) {
  return (
    <nav className="bg-blue-600 text-white px-8 py-4 shadow mb-8 flex items-center justify-between">
      <div className="text-2xl font-bold">Rakshak</div>
      <div className="space-x-6 flex items-center">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/shelters" className="hover:underline">Shelters</Link>
        <Link to="/about" className="hover:underline">About</Link>
        {isAdmin ? (
          <>
            <Link to="/admin" className="ml-6 px-4 py-2 bg-orange-600 rounded">Admin</Link>
            <button onClick={onAdminLogout} className="ml-4 px-4 py-2 bg-red-600 rounded text-white">
              Admin Logout
            </button>
          </>
        ) : (
          <Link to="/admin-login" className="ml-6 px-4 py-2 bg-orange-600 rounded">Admin Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
