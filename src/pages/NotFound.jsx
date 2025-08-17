import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-5xl font-bold text-red-600 mb-4">404</h1>
      <p className="text-lg text-gray-800 mb-6">Page Not Found</p>
      <Link
        to="/"
        className="text-blue-600 hover:underline font-semibold px-4 py-2 rounded"
      >
        Go to Home
      </Link>
    </main>
  );
}

export default NotFound;
