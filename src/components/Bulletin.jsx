function Bulletin({ alerts, weather }) {
  return (
    <section className="w-full max-w-xl mx-auto bg-yellow-50 border border-yellow-300 rounded-xl shadow p-6 mb-8">
      <h2 className="text-2xl font-bold text-yellow-800 mb-4">Emergency Bulletin</h2>
      
      {alerts && alerts.length > 0 ? (
        <ul>
          {alerts.map((alert, idx) => (
            <li key={idx} className="mb-2 text-red-800 font-semibold">
              🚨 {alert}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-700 mb-4">No active warnings. Stay safe!</p>
      )}

      {weather && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-blue-700 mb-2">Weather Details:</h3>
          <p><strong>Temperature:</strong> {weather.temp}°C</p>
          <p><strong>Condition:</strong> {weather.condition}</p>
          <p><strong>Wind:</strong> {weather.wind}km/h</p>
          <p className="text-sm text-gray-500 mt-2">Last updated: {weather.updatedAt}</p>
        </div>
      )}
    </section>
  );
}

export default Bulletin;
