import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8000/api';

const AddCarPage = () => {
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
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'dealer') {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpload = (e) => {
    const files = e.target.files;
    if (files) {
      setImages(Array.from(files));
    } else {
      setImages([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      images.forEach((image) => {
        formData.append('images', image);
      });

      const res = await fetch(`${API_BASE}/cars/create/`, {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create car');
      navigate('/dealer/cars');
    } catch (err) {
      setError(err.message || 'Failed to create car');
    } finally {
      setSubmitting(false);
    }
  };

  if (!user || user.role !== 'dealer') return null;

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Add a New Car</h1>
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
          <label className="block text-xs text-slate-500 dark:text-slate-300 mb-2">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full border dark:border-slate-700 rounded-lg px-4 py-3 text-sm dark:bg-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            rows={4}
          />
        </div>

        <div>
          <label className="block text-xs text-slate-500 dark:text-slate-300 mb-2">Upload Images (Multiple)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            multiple
            className="text-sm text-slate-500 dark:text-slate-300"
          />
          {images.length > 0 && (
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              <p>Selected Images:</p>
              <ul>
                {images.map((file, index) => (
                  <li key={index}>{file.name}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-60"
        >
          {submitting ? 'Saving...' : 'Add Car'}
        </button>
      </form>
    </div>
  );
};

export default AddCarPage;
