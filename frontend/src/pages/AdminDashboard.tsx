import { useEffect, useState } from 'react';
import { adminAPI } from '../services/api';

export default function AdminDashboard() {
  const [reports, setReports] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [reportsRes, ordersRes] = await Promise.all([
        adminAPI.getReports(),
        adminAPI.getOrders({ limit: 10 }),
      ]);
      setReports(reportsRes.data);
      setOrders(ordersRes.data.orders);
    } catch (error) {
      console.error('Failed to load admin data:', error);
    } finally {
      setLoading(false);
    }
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
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid md:grid-cols-4 gap-6 mb-12">
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-600 mb-1">Total Users</h3>
          <p className="text-3xl font-bold text-primary-600">{reports?.summary?.totalUsers || 0}</p>
        </div>
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-600 mb-1">Total Orders</h3>
          <p className="text-3xl font-bold text-primary-600">{reports?.summary?.totalOrders || 0}</p>
        </div>
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-600 mb-1">Total Revenue</h3>
          <p className="text-3xl font-bold text-primary-600">
            ${reports?.summary?.totalRevenue?.toFixed(2) || '0.00'}
          </p>
        </div>
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-600 mb-1">Recent Orders (30d)</h3>
          <p className="text-3xl font-bold text-primary-600">{reports?.summary?.recentOrders || 0}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Top Selling Garments</h2>
          <div className="space-y-2">
            {reports?.topGarments?.map((item: any, index: number) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-gray-700">{item.garment}</span>
                <span className="font-semibold">{item.orders} orders</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {orders.map((order: any) => (
              <div key={order.id} className="flex justify-between items-center border-b pb-2">
                <div>
                  <p className="font-medium">Order #{order.id.slice(0, 8)}</p>
                  <p className="text-sm text-gray-500">{order.user.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">${order.totalPrice.toFixed(2)}</p>
                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">
                    {order.orderStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
