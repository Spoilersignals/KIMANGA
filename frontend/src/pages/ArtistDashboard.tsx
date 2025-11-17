import { useEffect, useState } from 'react';
import { artistAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function ArtistDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadDashboard();
    loadOrders();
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

  const loadOrders = async () => {
    try {
      const response = await artistAPI.getOrders();
      setOrders(response.data.orders || []);
    } catch (error) {
      console.error('Failed to load artist orders:', error);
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

      <div className="grid md:grid-cols-2 gap-6 mb-8">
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

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Customer Orders</h2>
          {orders.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No customer orders yet</p>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 5).map((order: any) => (
                <div key={order.id} className="flex justify-between items-center border-b pb-3">
                  <div>
                    <p className="font-medium">{order.user?.name}</p>
                    <p className="text-sm text-gray-500">
                      {order.quantity} items • {order.garment?.name}
                    </p>
                    {order.paymentStatus !== 'COMPLETED' && (
                      <p className="text-xs text-red-600 font-semibold mt-1">
                        ⚠ Not Paid
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary-600">${order.totalPrice.toFixed(2)}</p>
                    <p className="text-xs text-gray-500">{order.orderStatus}</p>
                  </div>
                </div>
              ))}
              {orders.length > 5 && (
                <button 
                  onClick={() => navigate('/artist/orders')} 
                  className="text-primary-600 text-sm hover:underline w-full text-center mt-2"
                >
                  View all {orders.length} orders
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
