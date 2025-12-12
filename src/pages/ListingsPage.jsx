import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_BASE = 'http://localhost:8000/api';

const ListingsPage = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    make: '',
    model: '',
    year: '',
    price: '',
    fuel_type: '',
    transmission: '',
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken'); 
    setIsLoggedIn(!!token); 

    if (isLoggedIn) {
      fetchCars(filters);
    }
  }, [filters, isLoggedIn]);

  const fetchCars = async (f) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(f).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
      const res = await fetch(`${API_BASE}/cars/?${params.toString()}`);
      const data = await res.json();
      setCars(data.results || []);
    } catch (err) {
      console.error('Error loading cars', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchCars(filters);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Browse Cars</h1>
      </div>

      {!isLoggedIn ? (
        <div className="text-center p-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">You must be logged in to browse cars.</p>
          <Link
            to="/login"
            className="text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Login
          </Link>
        </div>
      ) : (
        <>
          <form
            onSubmit={handleFilterSubmit}
            className="grid grid-cols-2 md:grid-cols-6 gap-3 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm"
          >
            <input
              name="make"
              value={filters.make}
              onChange={handleChange}
              placeholder="Make"
              className="input dark:bg-gray-700 dark:text-white"
            />
            <input
              name="model"
              value={filters.model}
              onChange={handleChange}
              placeholder="Model"
              className="input dark:bg-gray-700 dark:text-white"
            />
            <input
              name="year"
              value={filters.year}
              onChange={handleChange}
              placeholder="Year"
              className="input dark:bg-gray-700 dark:text-white"
            />
            <input
              name="price"
              value={filters.price}
              onChange={handleChange}
              placeholder="Max price"
              className="input dark:bg-gray-700 dark:text-white"
            />
            <input
              name="fuel_type"
              value={filters.fuel_type}
              onChange={handleChange}
              placeholder="Fuel type"
              className="input dark:bg-gray-700 dark:text-white"
            />
            <input
              name="transmission"
              value={filters.transmission}
              onChange={handleChange}
              placeholder="Transmission"
              className="input dark:bg-gray-700 dark:text-white"
            />
            <button
              type="submit"
              className="col-span-2 md:col-span-1 px-3 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
            >
              Filter
            </button>
          </form>

          {loading ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">Loading cars...</p>
          ) : cars.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No cars found. Try adjusting filters.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {cars.map((car) => (
                <Link
                  key={car.id}
                  to={`/cars/${car.id}`}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300"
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
                  <div className="p-4 space-y-2">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{car.title}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {car.make} {car.model} • {car.year}
                    </p>
                    <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                      €{car.price}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ListingsPage;
