import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from "firebase/firestore";
import db from '../firebase/firestore';
import { useEffect, useState } from 'react';

function ShelterDetail() {
  const { id } = useParams();
  const [shelter, setShelter] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchShelter() {
      const docRef = doc(db, "shelters", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setShelter({ id: docSnap.id, ...docSnap.data() });
      }
      setLoading(false);
    }
    fetchShelter();
  }, [id]);

  if (loading) return <div>Loading...</div>;

  if (!shelter) {
    return (
      <div style={{padding: '2rem'}}>
        <h2 style={{fontWeight: 'bold', fontSize: '2rem', marginBottom: '1rem'}}>Shelter not found</h2>
        <Link to="/shelters" style={{ color: '#2563eb', textDecoration: 'underline' }}>Back to shelters</Link>
      </div>
    );
  }

  return (
    <div style={{padding: '2rem'}}>
      <h2 style={{fontWeight: 'bold', fontSize: '2rem', marginBottom: '1rem'}}>{shelter.name}</h2>
      <p><strong>Status:</strong> {shelter.status}</p>
      <p><strong>Address:</strong> {shelter.address}</p>
      <p><strong>Capacity:</strong> {shelter.capacity}</p>
      <p><strong>Contact:</strong> {shelter.contact}</p>
      <Link to="/shelters" style={{ color: '#2563eb', textDecoration: 'underline', marginTop: '1rem', display: 'inline-block' }}>Back to shelters</Link>
    </div>
  );
}

export default ShelterDetail;
