import Navbar from './Navbar';

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 p-4">{children}</main>
      {/* Optional Footer can be added here */}
    </>
  );
}
