import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8000/api';

const FavoritesPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const fetchFavorites = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/cars/favorites/`, {
          credentials: 'include',
        });
        const data = await res.json();
        setFavorites(data.results || []);
      } catch (err) {
        console.error('Error loading favorites', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">My favorite cars</h1>
      {loading ? (
        <p className="text-sm text-slate-500">Loading favorites...</p>
      ) : favorites.length === 0 ? (
        <p className="text-sm text-slate-500">You don't have any favorites yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {favorites.map((car) => (
            <Link
              key={car.id}
              to={`/cars/${car.id}`}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="aspect-video bg-slate-100 dark:bg-gray-700">
                {car.images && car.images.length > 0 ? (
                  <img
                    src={`http://127.0.0.1:8000${car.images[0]}`}
                    alt={car.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-slate-400 dark:text-slate-500">
                    No image
                  </div>
                )}
              </div>
              <div className="p-3 space-y-1">
                <h2 className="text-sm font-semibold line-clamp-1 text-slate-900 dark:text-white">
                  {car.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {car.make} {car.model} • {car.year}
                </p>
                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  €{car.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
