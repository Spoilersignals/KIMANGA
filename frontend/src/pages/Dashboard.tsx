import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { designAPI, orderAPI } from '../services/api';
import { Design, Order } from '../types';

export default function Dashboard() {
  const { user } = useAuthStore();
  const [designs, setDesigns] = useState<Design[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [designsRes, ordersRes] = await Promise.all([
        designAPI.getAll(),
        orderAPI.getAll(),
      ]);
      setDesigns(designsRes.data.designs.slice(0, 5));
      setOrders(ordersRes.data.orders.slice(0, 5));
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-center">Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">Welcome, {user?.name}!</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-600">Total Designs</h3>
          <p className="text-4xl font-bold text-primary-600 mt-2">{designs.length}</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-600">Active Orders</h3>
          <p className="text-4xl font-bold text-primary-600 mt-2">
            {orders.filter((o) => !['DELIVERED', 'CANCELLED'].includes(o.orderStatus)).length}
          </p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-600">Completed Orders</h3>
          <p className="text-4xl font-bold text-primary-600 mt-2">
            {orders.filter((o) => o.orderStatus === 'DELIVERED').length}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Recent Designs</h2>
            <Link to="/designs" className="text-primary-600 hover:underline">
              View All
            </Link>
          </div>
          {designs.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No designs yet</p>
          ) : (
            <div className="space-y-3">
              {designs.map((design) => (
                <div key={design.id} className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">{design.title}</p>
                    <p className="text-sm text-gray-500">{design.garment?.name}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded ${design.isDraft ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                    {design.isDraft ? 'Draft' : 'Final'}
                  </span>
                </div>
              ))}
            </div>
          )}
          <Link to="/designs/new" className="btn-primary w-full mt-4">
            Create New Design
          </Link>
        </div>

        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Recent Orders</h2>
            <Link to="/orders" className="text-primary-600 hover:underline">
              View All
            </Link>
          </div>
          {orders.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No orders yet</p>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <div key={order.id} className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">Order #{order.id.slice(0, 8)}</p>
                    <p className="text-sm text-gray-500">${order.totalPrice.toFixed(2)}</p>
                  </div>
                  <span className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-800">
                    {order.orderStatus}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
