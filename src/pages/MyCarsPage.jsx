import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8000/api';

const MyCarsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'dealer') {
      navigate('/login');
      return;
    }
    const fetchMyCars = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/cars/mine/`, {
          credentials: 'include',
        });
        const data = await res.json();
        setCars(data.results || []);
      } catch (err) {
        console.error('Error loading my cars', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyCars();
  }, [user, navigate]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this car?')) return;
    try {
      const res = await fetch(`${API_BASE}/cars/${id}/delete/`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        alert(data.error || 'Failed to delete car');
        return;
      }
      setCars((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error('Error deleting car', err);
    }
  };

  if (!user || user.role !== 'dealer') return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">My cars</h1>
        <Link
          to="/cars/new"
          className="px-3 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
        >
          Add car
        </Link>
      </div>
      {loading ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">Loading your cars...</p>
      ) : cars.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          You don't have any cars yet. Add your first listing.
        </p>
      ) : (
        <div className="space-y-3">
          {cars.map((car) => (
            <div
              key={car.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-3 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-24 h-16 bg-slate-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                  {car.images && car.images.length > 0 ? (
                    <img
                      src={`http://127.0.0.1:8000${car.images[0]}`}
                      alt={car.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400 dark:text-slate-500">
                      No image
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-white">{car.title}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {car.make} {car.model} • {car.year}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate(`/cars/${car.id}/edit`)}
                  className="text-xs px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(car.id)}
                  className="text-xs px-3 py-1 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 dark:text-red-400 dark:border-red-600 dark:hover:bg-red-600"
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
};

export default MyCarsPage;
