import { useState, useEffect } from 'react';

function App() {
  const [timing, setTiming] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTiming = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('http://localhost:5000/api/gettiming');
      
      if (!response.ok) {
        throw new Error('Failed to fetch timing data');
      }
      
      const data = await response.json();
      setTiming(data.timing);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message);
      console.error('Error fetching timing:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTiming();
    
    const intervalId = setInterval(fetchTiming, 60000);
    
    return () => clearInterval(intervalId);
  }, []);

  const getHealthStatus = (value) => {
    if (value < 15) return { label: 'Healthy', color: 'bg-green-500' };
    if (value <= 19) return { label: 'Warning', color: 'bg-yellow-500' };
    return { label: 'Critical', color: 'bg-red-500' };
  };

  const getStatusStyles = (value) => {
    if (value < 15) return 'text-green-600 bg-green-50 border-green-200';
    if (value <= 19) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const healthStatus = timing ? getHealthStatus(timing) : null;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Service Health Dashboard
        </h1>
        
        <div className="text-center">
          <div className="mb-6">
            <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">
              Current Timing
            </p>
            <div className="mt-2">
              {loading ? (
                <span className="text-5xl font-bold text-gray-400">Loading...</span>
              ) : error ? (
                <span className="text-5xl font-bold text-red-500">Error</span>
              ) : timing !== null ? (
                <span className={`text-6xl font-bold ${timing < 15 ? 'text-green-600' : timing <= 19 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {timing}
                </span>
              ) : null}
            </div>
            <p className="text-lg text-gray-600 mt-2">minutes</p>
          </div>

          {healthStatus && (
            <div className={`inline-block px-4 py-2 rounded-full border ${getStatusStyles(timing)} mb-6`}>
              <span className="font-semibold">{healthStatus.label}</span>
            </div>
          )}

          {lastUpdated && (
            <p className="text-sm text-gray-400">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-4 text-center text-sm">
            <div>
              <p className="text-green-500 font-semibold">Healthy</p>
              <p className="text-gray-500">5-14 min</p>
            </div>
            <div>
              <p className="text-yellow-500 font-semibold">Warning</p>
              <p className="text-gray-500">15-19 min</p>
            </div>
            <div>
              <p className="text-red-500 font-semibold">Critical</p>
              <p className="text-gray-500">20+ min</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
