import { useEffect, useState } from 'react';
import { artistAPI } from '../services/api';

export default function ArtistDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await artistAPI.getDashboard();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to load artist dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadTemplate = async () => {
    alert('Template upload feature - integrate with file upload');
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-center">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Artist Dashboard</h1>
        <button onClick={handleUploadTemplate} className="btn-primary">
          Upload Template
        </button>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-12">
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-600 mb-1">Total Earnings</h3>
          <p className="text-3xl font-bold text-primary-600">
            ${stats?.artist?.totalEarnings?.toFixed(2) || '0.00'}
          </p>
        </div>
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-600 mb-1">Total Templates</h3>
          <p className="text-3xl font-bold text-primary-600">
            {stats?.stats?.totalTemplates || 0}
          </p>
        </div>
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-600 mb-1">Total Downloads</h3>
          <p className="text-3xl font-bold text-primary-600">
            {stats?.stats?.totalDownloads || 0}
          </p>
        </div>
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-600 mb-1">Total Views</h3>
          <p className="text-3xl font-bold text-primary-600">
            {stats?.stats?.totalViews || 0}
          </p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-4">Recent Templates</h2>
        {stats?.recentTemplates?.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No templates uploaded yet</p>
        ) : (
          <div className="space-y-3">
            {stats?.recentTemplates?.map((template: any) => (
              <div key={template.id} className="flex justify-between items-center border-b pb-3">
                <div>
                  <p className="font-medium">{template.title}</p>
                  <p className="text-sm text-gray-500">${template.price.toFixed(2)}</p>
                </div>
                <div className="text-right text-sm text-gray-600">
                  <p>{template.downloads} downloads</p>
                  <p>{template.views} views</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
