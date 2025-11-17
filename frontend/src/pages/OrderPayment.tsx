import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { orderAPI } from '../services/api';

declare global {
  interface Window {
    paypal?: any;
  }
}

export default function OrderPayment() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [paypalLoaded, setPaypalLoaded] = useState(false);

  useEffect(() => {
    loadOrder();
    loadPayPalScript();
  }, [id]);

  const loadOrder = async () => {
    try {
      const response = await orderAPI.getById(id!);
      setOrder(response.data.order);
    } catch (err) {
      console.error('Failed to load order:', err);
      setError('Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  const loadPayPalScript = () => {
    if (window.paypal) {
      setPaypalLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://www.paypal.com/sdk/js?client-id=${import.meta.env.VITE_PAYPAL_CLIENT_ID}&currency=USD`;
    script.addEventListener('load', () => setPaypalLoaded(true));
    document.body.appendChild(script);
  };

  useEffect(() => {
    if (paypalLoaded && order && order.paymentStatus !== 'COMPLETED') {
      renderPayPalButton();
    }
  }, [paypalLoaded, order]);

  const renderPayPalButton = () => {
    const buttonContainer = document.getElementById('paypal-button-container');
    if (!buttonContainer || !window.paypal) return;

    buttonContainer.innerHTML = '';

    window.paypal.Buttons({
      createOrder: (data: any, actions: any) => {
        return actions.order.create({
          purchase_units: [{
            amount: {
              value: order.totalPrice.toFixed(2),
            },
            description: `Order #${order.id.slice(0, 8)} - ${order.quantity} items`,
          }],
        });
      },
      onApprove: async (data: any, actions: any) => {
        try {
          const details = await actions.order.capture();
          await handlePaymentSuccess(details);
        } catch (err) {
          console.error('Payment capture error:', err);
          setError('Payment failed. Please try again.');
        }
      },
      onError: (err: any) => {
        console.error('PayPal error:', err);
        setError('Payment failed. Please try again.');
      },
    }).render('#paypal-button-container');
  };

  const handlePaymentSuccess = async (paymentDetails: any) => {
    try {
      await orderAPI.confirmPayment(order.id, {
        paymentMethod: 'paypal',
        transactionId: paymentDetails.id,
        paymentDetails: JSON.stringify(paymentDetails),
      });

      navigate('/orders?success=true');
    } catch (err) {
      console.error('Failed to confirm payment:', err);
      setError('Payment received but order confirmation failed. Please contact support.');
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <p className="text-center">Loading...</p>
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-red-50 text-red-600 p-4 rounded-lg">{error}</div>
      </div>
    );
  }

  if (order?.paymentStatus === 'COMPLETED') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="card text-center">
          <div className="text-green-600 text-5xl mb-4">✓</div>
          <h2 className="text-2xl font-bold mb-4">Payment Completed!</h2>
          <p className="text-gray-600 mb-6">Your order has been confirmed.</p>
          <button onClick={() => navigate('/orders')} className="btn-primary">
            View My Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Complete Payment</h1>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">{error}</div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          
          {order?.design?.previewImage && (
            <img
              src={order.design.previewImage}
              alt={order.design.title}
              className="w-full rounded-lg mb-4"
            />
          )}

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Design:</span>
              <span className="font-medium">{order?.design?.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Garment:</span>
              <span className="font-medium">{order?.garment?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Quantity:</span>
              <span className="font-medium">{order?.quantity} items</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Branding:</span>
              <span className="font-medium">{order?.brandingMethod?.replace(/_/g, ' ')}</span>
            </div>
            <div className="border-t pt-2 mt-2 flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span>${order?.totalPrice?.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
          
          {!paypalLoaded && (
            <p className="text-gray-600">Loading PayPal...</p>
          )}
          
          <div id="paypal-button-container"></div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-gray-700">
            <p className="font-semibold mb-2">Secure Payment with PayPal</p>
            <ul className="space-y-1 text-xs">
              <li>✓ Safe and secure checkout</li>
              <li>✓ Buyer protection included</li>
              <li>✓ No PayPal account required</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
