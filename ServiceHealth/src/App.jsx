import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function App() {
  const [timing, setTiming] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timingHistory, setTimingHistory] = useState([]);

  const fetchTiming = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch current timing (mock data for testing)
      // Uncomment the following lines when backend is available:
      /*
      const timingResponse = await fetch('http://localhost:5000/api/gettiming');

      if (!timingResponse.ok) {
        throw new Error('Failed to fetch timing data');
      }

      const timingData = await timingResponse.json();
      setTiming(timingData.timing);
      setLastUpdated(new Date());

      // Fetch historical data
      const historyResponse = await fetch('http://localhost:5000/api/history');

      if (!historyResponse.ok) {
        throw new Error('Failed to fetch historical data');
      }

      const historyData = await historyResponse.json();
      setTimingHistory(historyData.reverse()); // Reverse to show oldest first
      */

      // Mock data for testing
      setTiming(Math.floor(Math.random() * 26) + 5); // Random value between 5-30
      setLastUpdated(new Date());

      // Generate mock historical data
      const mockHistory = [];
      const now = new Date();
      for (let i = 59; i >= 0; i--) {
        const timestamp = new Date(now.getTime() - i * 60000); // Every minute
        mockHistory.push({
          timestamp: timestamp.toISOString(),
          timing_value: Math.floor(Math.random() * 26) + 5 // Random value between 5-30
        });
      }
      setTimingHistory(mockHistory);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching data:', err);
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

  // Format data for the chart
  const chartData = timingHistory.map(item => ({
    time: new Date(item.timestamp).toLocaleTimeString(),
    timing: item.timing_value
  }));

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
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

        {/* Historical Data Visualization */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
            Timing History (Last {timingHistory.length} readings)
          </h2>

          {chartData.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="time"
                    tick={{ fontSize: 12 }}
                    interval={Math.max(0, Math.floor(chartData.length / 10))}
                  />
                  <YAxis
                    domain={[0, 35]}
                    tick={{ fontSize: 12 }}
                    label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip
                    formatter={(value) => [`${value} minutes`, 'Timing']}
                    labelFormatter={(label) => `Time: ${label}`}
                  />
                  <Line
                    type="monotone"
                    dataKey="timing"
                    stroke="#8884d8"
                    strokeWidth={2}
                    dot={{ r: 2 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              {loading ? 'Loading historical data...' : 'No historical data available'}
            </div>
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
