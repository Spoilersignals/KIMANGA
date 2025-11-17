import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { designAPI, garmentAPI, orderAPI } from '../services/api';
import { Design, Garment } from '../types';

export default function CreateOrder() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const designId = searchParams.get('designId');

  const [design, setDesign] = useState<Design | null>(null);
  const [garments, setGarments] = useState<Garment[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    garmentId: '',
    quantity: 10,
    brandingMethod: 'SCREEN_PRINTING',
    sizeBreakdown: {
      XS: 0,
      S: 0,
      M: 0,
      L: 0,
      XL: 0,
      XXL: 0,
    },
  });

  useEffect(() => {
    loadData();
  }, [designId]);

  const loadData = async () => {
    try {
      if (!designId) {
        setError('No design selected');
        setLoading(false);
        return;
      }

      const [designRes, garmentsRes] = await Promise.all([
        designAPI.getById(designId),
        garmentAPI.getAll(),
      ]);

      setDesign(designRes.data.design);
      setGarments(garmentsRes.data.garments);
      
      if (designRes.data.design.garmentId) {
        setFormData(prev => ({ ...prev, garmentId: designRes.data.design.garmentId }));
      }
    } catch (err) {
      console.error('Failed to load data:', err);
      setError('Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  const handleSizeChange = (size: string, value: number) => {
    setFormData({
      ...formData,
      sizeBreakdown: {
        ...formData.sizeBreakdown,
        [size]: Math.max(0, value),
      },
    });
  };

  const totalQuantity = Object.values(formData.sizeBreakdown).reduce((a, b) => a + b, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (totalQuantity === 0) {
      setError('Please select at least one item');
      return;
    }

    if (!formData.garmentId) {
      setError('Please select a garment type');
      return;
    }

    setSubmitting(true);

    try {
      const response = await orderAPI.create({
        designId: designId!,
        garmentId: formData.garmentId,
        quantity: totalQuantity,
        sizeBreakdown: formData.sizeBreakdown,
        brandingMethod: formData.brandingMethod,
      });

      navigate(`/orders/${response.data.order.id}/payment`);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create order');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <p className="text-center">Loading...</p>
      </div>
    );
  }

  if (error && !design) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-red-50 text-red-600 p-4 rounded-lg">{error}</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Create Order</h1>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">{error}</div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Design Preview</h2>
          {design?.previewImage && (
            <img
              src={design.previewImage}
              alt={design.title}
              className="w-full rounded-lg mb-4"
            />
          )}
          <h3 className="font-semibold">{design?.title}</h3>
          <p className="text-sm text-gray-600">{design?.garment?.name}</p>
        </div>

        <form onSubmit={handleSubmit} className="card">
          <h2 className="text-xl font-semibold mb-4">Order Details</h2>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Garment Type</label>
            <select
              className="input-field"
              value={formData.garmentId}
              onChange={(e) => setFormData({ ...formData, garmentId: e.target.value })}
              required
            >
              <option value="">Select garment type</option>
              {garments.map((garment) => (
                <option key={garment.id} value={garment.id}>
                  {garment.name} - ${garment.basePrice}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Branding Method</label>
            <select
              className="input-field"
              value={formData.brandingMethod}
              onChange={(e) => setFormData({ ...formData, brandingMethod: e.target.value })}
            >
              <option value="SCREEN_PRINTING">Screen Printing (+$5/item)</option>
              <option value="DIRECT_TO_GARMENT">Direct to Garment (+$7/item)</option>
              <option value="DYE_SUBLIMATION">Dye Sublimation (+$8/item)</option>
              <option value="HEAT_PRESS">Heat Press (+$4/item)</option>
              <option value="VINYL_CUTTING">Vinyl Cutting (+$6/item)</option>
              <option value="DIGITAL_EMBROIDERY">Digital Embroidery (+$10/item)</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Size Breakdown</label>
            <div className="grid grid-cols-2 gap-3">
              {Object.keys(formData.sizeBreakdown).map((size) => (
                <div key={size}>
                  <label className="text-xs text-gray-600">{size}</label>
                  <input
                    type="number"
                    min="0"
                    className="input-field"
                    value={formData.sizeBreakdown[size as keyof typeof formData.sizeBreakdown]}
                    onChange={(e) => handleSizeChange(size, parseInt(e.target.value) || 0)}
                  />
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Total Quantity: <strong>{totalQuantity}</strong>
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <h3 className="font-semibold mb-2">Bulk Discounts</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• 10-19 items: 5% off</li>
              <li>• 20-49 items: 10% off</li>
              <li>• 50+ items: 15% off</li>
            </ul>
          </div>

          <button
            type="submit"
            className="w-full btn-primary"
            disabled={submitting || totalQuantity === 0}
          >
            {submitting ? 'Creating Order...' : 'Continue to Payment'}
          </button>
        </form>
      </div>
    </div>
  );
}
