import Bulletin from '../components/Bulletin';

const alerts = [
  "Heavy rainfall warning issued till 6 PM.",
  "Earthquake tremors felt, expect aftershocks. Check shelter status.",
];

const weather = {
  temp: 28,
  condition: "Heavy Rain",
  wind: 12,
  updatedAt: "Aug 17, 2025 12:30 AM",
};

function Home() {
  return (
    <main className="flex flex-col items-center py-10">
      <Bulletin alerts={alerts} weather={weather} />
      <h1 className="text-4xl font-bold text-blue-600 mb-6">Welcome to Rakshak</h1>
      <p className="text-gray-800 text-lg mb-10">Protecting lives with quick access to shelters.</p>
    </main>
  );
}

export default Home;
