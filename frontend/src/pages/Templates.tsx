import { useEffect, useState } from 'react';
import { templateAPI } from '../services/api';
import { Template } from '../types';

export default function Templates() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      const response = await templateAPI.getAll();
      setTemplates(response.data.templates);
    } catch (error) {
      console.error('Failed to load templates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (id: string) => {
    try {
      await templateAPI.download(id);
      alert('Template downloaded! You can now use it in your designs.');
    } catch (error) {
      console.error('Failed to download template:', error);
      alert('Failed to download template');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-center">Loading templates...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Artist Templates</h1>
        <p className="text-gray-600">Browse and download professional designs from our artist community</p>
      </div>

      {templates.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">No templates available yet</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-4 gap-6">
          {templates.map((template) => (
            <div key={template.id} className="card p-0 overflow-hidden">
              <img
                src={template.previewImage || template.imagePath}
                alt={template.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold mb-1">{template.title}</h3>
                {template.artist && (
                  <p className="text-xs text-gray-500 mb-2">by {template.artist.user.name}</p>
                )}
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {template.description || 'Professional design template'}
                </p>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-primary-600">
                    ${template.price.toFixed(2)}
                  </span>
                  <div className="text-xs text-gray-500">
                    <span>{template.downloads} downloads</span>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload(template.id)}
                  className="btn-primary w-full text-sm py-2"
                >
                  Use Template
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
