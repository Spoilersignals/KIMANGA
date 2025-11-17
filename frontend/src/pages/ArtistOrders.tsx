import { useEffect, useState } from 'react';
import { artistAPI } from '../services/api';

export default function ArtistOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'paid' | 'unpaid'>('all');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const response = await artistAPI.getOrders();
      setOrders(response.data.orders || []);
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter(order => {
    if (filter === 'paid') return order.paymentStatus === 'COMPLETED';
    if (filter === 'unpaid') return order.paymentStatus !== 'COMPLETED';
    return true;
  });

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <p className="text-center">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Customer Orders</h1>

      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded ${filter === 'all' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
        >
          All ({orders.length})
        </button>
        <button
          onClick={() => setFilter('paid')}
          className={`px-4 py-2 rounded ${filter === 'paid' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
        >
          Paid ({orders.filter(o => o.paymentStatus === 'COMPLETED').length})
        </button>
        <button
          onClick={() => setFilter('unpaid')}
          className={`px-4 py-2 rounded ${filter === 'unpaid' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
        >
          Unpaid ({orders.filter(o => o.paymentStatus !== 'COMPLETED').length})
        </button>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">No orders found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order: any) => (
            <div key={order.id} className="card">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-lg">{order.user?.name}</h3>
                    {order.paymentStatus !== 'COMPLETED' ? (
                      <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded">
                        ⚠ NOT PAID
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded">
                        ✓ PAID
                      </span>
                    )}
                    <span className={`px-2 py-1 text-xs rounded ${
                      order.orderStatus === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                      order.orderStatus === 'APPROVED' ? 'bg-blue-100 text-blue-800' :
                      order.orderStatus === 'IN_PRODUCTION' ? 'bg-purple-100 text-purple-800' :
                      order.orderStatus === 'SHIPPED' ? 'bg-indigo-100 text-indigo-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {order.orderStatus}
                    </span>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div>
                      <p><strong>Email:</strong> {order.user?.email}</p>
                      <p><strong>Phone:</strong> {order.user?.phone || 'N/A'}</p>
                      <p><strong>Design:</strong> {order.design?.title || 'N/A'}</p>
                    </div>
                    <div>
                      <p><strong>Garment:</strong> {order.garment?.name}</p>
                      <p><strong>Quantity:</strong> {order.quantity} items</p>
                      <p><strong>Branding:</strong> {order.brandingMethod?.replace(/_/g, ' ')}</p>
                    </div>
                  </div>

                  {order.sizeBreakdown && (
                    <div className="mt-3 text-sm">
                      <strong>Sizes:</strong>
                      <div className="flex gap-2 mt-1">
                        {Object.entries(JSON.parse(order.sizeBreakdown)).map(([size, qty]: [string, any]) => (
                          qty > 0 && (
                            <span key={size} className="px-2 py-1 bg-gray-100 rounded text-xs">
                              {size}: {qty}
                            </span>
                          )
                        ))}
                      </div>
                    </div>
                  )}

                  <p className="text-xs text-gray-500 mt-3">
                    Ordered on {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="text-right ml-6">
                  <p className="text-2xl font-bold text-primary-600">
                    ${order.totalPrice.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
