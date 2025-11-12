import { useEffect, useState } from 'react';
import { getPlayCounts, getCategoryDistribution } from '../services/analyticsService';
import Plot from 'react-plotly.js';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Analytics = () => {
  const { user, language } = useAuth();
  const [playCounts, setPlayCounts] = useState({ labels: [], values: [], title: '' });
  const [categoryDist, setCategoryDist] = useState({ labels: [], values: [], title: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const translations = {
    Hindi: { analytics: "विश्लेषण", no_data: "कोई डेटा उपलब्ध नहीं" },
    English: { analytics: "Analytics", no_data: "No data available" }
  };
  const lang = translations[language];

  // … fetch logic unchanged …

  return (
    <div className="h-full">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{lang.analytics}</h1>

      {loading && <p className="text-gray-700">Loading...</p>}

      {error && (
        <div className="text-center py-16">
          <p className="text-red-600 text-lg mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">{playCounts.title}</h2>
            {playCounts.labels.length > 0 ? (
              <Plot
                data={[{ x: playCounts.labels, y: playCounts.values, type: 'bar', marker: { color: '#10B981' } }]}
                layout={{ height: 400, paper_bgcolor: 'transparent', plot_bgcolor: 'transparent', font: { color: '#1f2937' } }}
                className="w-full"
              />
            ) : (
              <p className="text-gray-600">{lang.no_data}</p>
            )}
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">{categoryDist.title}</h2>
            {categoryDist.labels.length > 0 ? (
              <Plot
                data={[{ labels: categoryDist.labels, values: categoryDist.values, type: 'pie', marker: { colors: ['#10B981', '#3B82F6', '#EF4444', '#F59E0B', '#8B5CF6'] } }]}
                layout={{ height: 400, paper_bgcolor: 'transparent', plot_bgcolor: 'transparent', font: { color: '#1f2937' } }}
                className="w-full"
              />
            ) : (
              <p className="text-gray-600">{lang.no_data}</p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Analytics;