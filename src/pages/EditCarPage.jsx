import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8000/api';

const EditCarPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    make: '',
    model: '',
    year: '',
    price: '',
    mileage: '',
    fuel_type: '',
    transmission: '',
    description: '',
  });
  const [selectedImages, setSelectedImages] = useState([]);
  const [removedImages, setRemovedImages] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'dealer') {
      navigate('/login');
      return;
    }

    const fetchCar = async () => {
      try {
        const res = await fetch(`${API_BASE}/cars/${id}/`, {
          credentials: 'include',
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load car');
        
        setForm({
          title: data.car.title || '',
          make: data.car.make || '',
          model: data.car.model || '',
          year: data.car.year || '',
          price: data.car.price || '',
          mileage: data.car.mileage || '',
          fuel_type: data.car.fuel_type || '',
          transmission: data.car.transmission || '',
          description: data.car.description || '',
        });

        setSelectedImages(data.car.images || []);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchCar();
  }, [user, id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedImages((prev) => [...prev, ...files]);
  };

  const handleRemoveImage = (index) => {
    const imageToRemove = selectedImages[index];
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
    if (typeof imageToRemove === 'string') {
      setRemovedImages((prev) => [...prev, imageToRemove]);
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setSaving(true);

  const formData = new FormData();

  for (let key in form) {
    if (form[key]) formData.append(key, form[key]);
  }

  selectedImages.forEach((image) => formData.append('images', image));
  removedImages.forEach((image) => formData.append('removed_images', image));

  try {
    const res = await fetch(`${API_BASE}/cars/${id}/update/`, {
      method: 'PUT',
      body: formData, 
      credentials: 'include',
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save changes');
    navigate('/dealer/cars');
  } catch (err) {
    setError(err.message || 'Failed to save changes');
  } finally {
    setSaving(false);
  }
};

  if (!user || user.role !== 'dealer') return null;
  if (!form.title) return <p className="text-sm text-slate-500">Loading car...</p>;

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Edit Car</h1>
      {error && <p className="text-sm text-red-500">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs text-slate-500 dark:text-slate-300 mb-2">Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full border dark:border-slate-700 rounded-lg px-4 py-3 text-sm dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 dark:text-slate-300 mb-2">Make</label>
            <input
              name="make"
              value={form.make}
              onChange={handleChange}
              className="w-full border dark:border-slate-700 rounded-lg px-4 py-3 text-sm dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 dark:text-slate-300 mb-2">Model</label>
            <input
              name="model"
              value={form.model}
              onChange={handleChange}
              className="w-full border dark:border-slate-700 rounded-lg px-4 py-3 text-sm dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 dark:text-slate-300 mb-2">Year</label>
            <input
              name="year"
              value={form.year}
              onChange={handleChange}
              className="w-full border dark:border-slate-700 rounded-lg px-4 py-3 text-sm dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 dark:text-slate-300 mb-2">Price (€)</label>
            <input
              name="price"
              value={form.price}
              onChange={handleChange}
              className="w-full border dark:border-slate-700 rounded-lg px-4 py-3 text-sm dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 dark:text-slate-300 mb-2">Mileage (km)</label>
            <input
              name="mileage"
              value={form.mileage}
              onChange={handleChange}
              className="w-full border dark:border-slate-700 rounded-lg px-4 py-3 text-sm dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 dark:text-slate-300 mb-2">Fuel type</label>
            <input
              name="fuel_type"
              value={form.fuel_type}
              onChange={handleChange}
              className="w-full border dark:border-slate-700 rounded-lg px-4 py-3 text-sm dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 dark:text-slate-300 mb-2">Transmission</label>
            <input
              name="transmission"
              value={form.transmission}
              onChange={handleChange}
              className="w-full border dark:border-slate-700 rounded-lg px-4 py-3 text-sm dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs text-slate-500 dark:text-slate-300 mb-2">Upload Images</label>
          <input
            type="file"
            name="images"
            accept="image/*"
            onChange={handleImageChange}
            multiple
            className="w-full border dark:border-slate-700 rounded-lg px-4 py-3 text-sm"
          />
        </div>
        <div className="mt-4">
          <h4 className="text-xs text-slate-500 mb-2">Selected Images</h4>
          <div className="flex gap-4">
            {selectedImages.map((image, index) => (
              <div key={index} className="relative">
                {typeof image === 'string' ? (
                  <img
                    src={`http://127.0.0.1:8000${image}`}
                    alt={`Existing Image ${index}`}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                ) : (
                  <img
                    src={URL.createObjectURL(image)}
                    alt={`Selected Image ${index}`}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                )}
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="absolute top-0 right-0 bg-red-600 text-white p-1 rounded-full"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save changes'}
        </button>
      </form>
    </div>
  );
};

export default EditCarPage;
