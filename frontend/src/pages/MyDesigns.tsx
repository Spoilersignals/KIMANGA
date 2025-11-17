import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { designAPI } from '../services/api';
import { Design } from '../types';

export default function MyDesigns() {
  const navigate = useNavigate();
  const [designs, setDesigns] = useState<Design[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDesigns();
  }, []);

  const loadDesigns = async () => {
    try {
      const response = await designAPI.getAll();
      setDesigns(response.data.designs);
    } catch (error) {
      console.error('Failed to load designs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this design?')) return;

    try {
      await designAPI.delete(id);
      setDesigns(designs.filter((d) => d.id !== id));
    } catch (error) {
      console.error('Failed to delete design:', error);
      alert('Failed to delete design');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-center">Loading designs...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Designs</h1>
        <Link to="/designs/new" className="btn-primary">
          Create New Design
        </Link>
      </div>

      {designs.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500 mb-4">You haven't created any designs yet</p>
          <Link to="/designs/new" className="btn-primary inline-block">
            Create Your First Design
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {designs.map((design) => (
            <div key={design.id} className="card">
              {design.previewImage && (
                <img
                  src={design.previewImage}
                  alt={design.title}
                  className="w-full h-48 object-cover rounded-t-lg -mt-6 -mx-6 mb-4"
                />
              )}
              <h3 className="font-semibold text-lg mb-2">{design.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{design.garment?.name}</p>
              <div className="flex items-center justify-between mb-4">
                <span className={`px-2 py-1 text-xs rounded ${design.isDraft ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                  {design.isDraft ? 'Draft' : 'Final'}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(design.updatedAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex gap-2">
                {!design.isDraft && (
                  <button
                    onClick={() => navigate(`/orders/new?designId=${design.id}`)}
                    className="btn-primary flex-1 text-sm py-2"
                  >
                    Order Now
                  </button>
                )}
                <Link to={`/designs/${design.id}/edit`} className="btn-secondary flex-1 text-center text-sm py-2">
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(design.id)}
                  className="btn-secondary text-sm py-2 bg-red-100 hover:bg-red-200 text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
