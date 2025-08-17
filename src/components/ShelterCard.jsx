import { Link } from 'react-router-dom';

function ShelterCard({ id, name, status }) {
  return (
    <Link to={`/shelters/${id}`} className="block">
      <div className="bg-white rounded-xl shadow-lg p-6 mb-4 flex flex-col items-center hover:shadow-2xl transition">
        <h2 className="font-bold text-xl text-blue-700 mb-2">{name}</h2>
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
            status === 'operational'
              ? 'bg-green-200 text-green-900'
              : 'bg-yellow-100 text-yellow-800'
          }`}
        >
          {status}
        </span>
      </div>
    </Link>
  );
}

export default ShelterCard;
