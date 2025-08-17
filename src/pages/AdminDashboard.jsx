function AdminDashboard({ adminUser, onLogout }) {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">Admin Dashboard</h1>
      <p className="mb-6">Welcome, {adminUser}!</p>
      <button
        onClick={onLogout}
        className="px-6 py-2 bg-red-600 text-white rounded font-semibold"
      >
        Logout
      </button>
      {/* Admin-only features go here */}
    </main>
  );
}

export default AdminDashboard;
