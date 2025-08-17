import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import db from "../firebase/firestore";
import ShelterCard from "../components/ShelterCard";

function Shelters() {
  const [shelters, setShelters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchShelters() {
      const querySnapshot = await getDocs(collection(db, "shelters"));
      const sheltersList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setShelters(sheltersList);
      setLoading(false);
    }
    fetchShelters();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading shelters...</div>;

  return (
    <main className="flex flex-col items-center py-10 w-full max-w-md mx-auto">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">Rakshak Shelters</h1>
      {shelters.length > 0 ? (
        shelters.map(shelter => (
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
