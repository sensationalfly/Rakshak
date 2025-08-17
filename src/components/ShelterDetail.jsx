import { useParams, Link } from 'react-router-dom';
import sheltersData from '../data/sheltersData';

// sheltersData can be imported or defined in a shared file.
// For this demo, keep it here for now:

function ShelterDetail() {
  const { id } = useParams();
  const shelterId = parseInt(id, 10);

  const shelter = sheltersData.find(s => s.id === shelterId);

  if (!shelter) {
    return (
      <div className="p-10">
        <h2 className="text-2xl font-bold mb-4">Shelter not found</h2>
        <Link to="/shelters" className="text-blue-600 hover:underline">Back to shelters</Link>
      </div>
    );
  }

  return (
    <div className="p-10 max-w-md mx-auto bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-4">{shelter.name}</h2>
      <p className="mb-2"><strong>Status:</strong> {shelter.status}</p>
      <p className="mb-2"><strong>Address:</strong> {shelter.address}</p>
      <p className="mb-2"><strong>Capacity:</strong> {shelter.capacity}</p>
      <p className="mb-4"><strong>Contact:</strong> {shelter.contact}</p>
      <Link to="/shelters" className="text-blue-600 hover:underline">Back to shelters</Link>
    </div>
  );
}

export default ShelterDetail;
