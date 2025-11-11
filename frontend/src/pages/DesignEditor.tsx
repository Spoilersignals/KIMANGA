import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fabric } from 'fabric';
import { garmentAPI, designAPI } from '../services/api';
import { Garment } from '../types';

export default function DesignEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const [garments, setGarments] = useState<Garment[]>([]);
  const [selectedGarment, setSelectedGarment] = useState<Garment | null>(null);
  const [designTitle, setDesignTitle] = useState('Untitled Design');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadGarments();
  }, []);

  useEffect(() => {
    if (canvasRef.current && !canvas) {
      const fabricCanvas = new fabric.Canvas(canvasRef.current, {
        width: 500,
        height: 600,
        backgroundColor: '#ffffff',
      });
      setCanvas(fabricCanvas);

      return () => {
        fabricCanvas.dispose();
      };
    }
  }, []);

  useEffect(() => {
    if (id && canvas) {
      loadDesign(id);
    }
  }, [id, canvas]);

  const loadGarments = async () => {
    try {
      const response = await garmentAPI.getAll();
      setGarments(response.data.garments);
      if (response.data.garments.length > 0) {
        setSelectedGarment(response.data.garments[0]);
      }
    } catch (error) {
      console.error('Failed to load garments:', error);
    }
  };

  const loadDesign = async (designId: string) => {
    try {
      const response = await designAPI.getById(designId);
      const design = response.data.design;
      setDesignTitle(design.title);
      if (canvas && design.designData) {
        canvas.loadFromJSON(JSON.parse(design.designData), () => {
          canvas.renderAll();
        });
      }
    } catch (error) {
      console.error('Failed to load design:', error);
    }
  };

  const addText = () => {
    if (!canvas) return;
    const text = new fabric.IText('Add your text', {
      left: 100,
      top: 100,
      fontFamily: 'Arial',
      fill: '#000000',
      fontSize: 40,
    });
    canvas.add(text);
    canvas.setActiveObject(text);
  };

  const addRect = () => {
    if (!canvas) return;
    const rect = new fabric.Rect({
      left: 100,
      top: 100,
      fill: '#3b82f6',
      width: 100,
      height: 100,
    });
    canvas.add(rect);
    canvas.setActiveObject(rect);
  };

  const addCircle = () => {
    if (!canvas) return;
    const circle = new fabric.Circle({
      left: 100,
      top: 100,
      fill: '#ef4444',
      radius: 50,
    });
    canvas.add(circle);
    canvas.setActiveObject(circle);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!canvas || !e.target.files?.[0]) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      fabric.Image.fromURL(event.target?.result as string, (img: fabric.Image) => {
        img.scaleToWidth(200);
        canvas.add(img);
        canvas.setActiveObject(img);
      });
    };
    reader.readAsDataURL(e.target.files[0]);
  };

  const deleteSelected = () => {
    if (!canvas) return;
    const activeObjects = canvas.getActiveObjects();
    canvas.remove(...activeObjects);
    canvas.discardActiveObject();
  };

  const saveDesign = async (isDraft: boolean) => {
    if (!canvas) return;
    setSaving(true);

    try {
      const designData = JSON.stringify(canvas.toJSON());
      const previewImage = canvas.toDataURL({ format: 'png' });

      const data = {
        garmentId: selectedGarment?.id,
        title: designTitle,
        designData,
        previewImage,
        isDraft,
      };

      if (id) {
        await designAPI.update(id, data);
      } else {
        await designAPI.create(data);
      }

      alert(isDraft ? 'Draft saved successfully!' : 'Design saved successfully!');
      navigate('/designs');
    } catch (error) {
      console.error('Failed to save design:', error);
      alert('Failed to save design');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex justify-between items-center">
        <input
          type="text"
          value={designTitle}
          onChange={(e) => setDesignTitle(e.target.value)}
          className="text-2xl font-bold border-b-2 border-transparent hover:border-gray-300 focus:border-primary-500 outline-none px-2"
        />
        <div className="space-x-2">
          <button onClick={() => saveDesign(true)} className="btn-secondary" disabled={saving}>
            Save Draft
          </button>
          <button onClick={() => saveDesign(false)} className="btn-primary" disabled={saving}>
            Save & Finalize
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-3 space-y-4">
          <div className="card">
            <h3 className="font-semibold mb-3">Garment Type</h3>
            <select
              className="input-field"
              value={selectedGarment?.id || ''}
              onChange={(e) => {
                const garment = garments.find((g) => g.id === e.target.value);
                setSelectedGarment(garment || null);
              }}
            >
              {garments.map((garment) => (
                <option key={garment.id} value={garment.id}>
                  {garment.name}
                </option>
              ))}
            </select>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-3">Add Elements</h3>
            <div className="space-y-2">
              <button onClick={addText} className="w-full btn-secondary text-sm">
                Add Text
              </button>
              <button onClick={addRect} className="w-full btn-secondary text-sm">
                Add Rectangle
              </button>
              <button onClick={addCircle} className="w-full btn-secondary text-sm">
                Add Circle
              </button>
              <label className="w-full btn-secondary text-sm block text-center cursor-pointer">
                Upload Image
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-3">Actions</h3>
            <button onClick={deleteSelected} className="w-full btn-secondary text-sm bg-red-100 hover:bg-red-200 text-red-700">
              Delete Selected
            </button>
          </div>
        </div>

        <div className="col-span-9">
          <div className="card">
            <div className="flex justify-center">
              <canvas ref={canvasRef} className="border-2 border-gray-300 rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
