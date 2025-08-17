import ShelterCard from '../components/ShelterCard';
import sheltersData from '../data/sheltersData';
import { useState } from 'react';

function Shelters() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredShelters = sheltersData.filter(
    (shelter) =>
      shelter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shelter.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="flex flex-col items-center py-10 w-full max-w-md mx-auto">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">Rakshak Shelters</h1>
      <input
        type="text"
        placeholder="Search shelters..."
        className="mb-6 p-3 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {filteredShelters.length > 0 ? (
        filteredShelters.map((shelter) => (
          <ShelterCard
            key={shelter.id}
            id={shelter.id}
            name={shelter.name}
            status={shelter.status}
          />
        ))
      ) : (
        <p className="text-gray-500">No shelters found.</p>
      )}
    </main>
  );
}

export default Shelters;
