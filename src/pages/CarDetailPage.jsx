import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8000/api';

const CarDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [car, setCar] = useState(null);
  const [dealer, setDealer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toggling, setToggling] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [currentModalImage, setCurrentModalImage] = useState(null);

  useEffect(() => {
    const fetchCar = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/cars/${id}/`, {
          credentials: 'include',
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load car');

        setCar(data.car);
        setDealer(data.car.dealer);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  const handleToggleFavorite = async () => {
    if (!user) return;
    setToggling(true);
    try {
      const res = await fetch(`${API_BASE}/cars/${id}/favorite/`, {
        method: 'POST',
        credentials: 'include',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update favorite');
      setCar(prev => ({ ...prev, is_favorite: data.favorited }));
    } catch (err) {
      console.error(err);
    } finally {
      setToggling(false);
    }
  };

  const openModal = (index) => {
    setCurrentModalImage(car.images[index]);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleModalNextImage = () => {
    const nextIndex = (car.images.indexOf(currentModalImage) + 1) % car.images.length;
    setCurrentModalImage(car.images[nextIndex]);
  };

  const handleModalPrevImage = () => {
    const prevIndex =
      car.images.indexOf(currentModalImage) === 0 ? car.images.length - 1 : car.images.indexOf(currentModalImage) - 1;
    setCurrentModalImage(car.images[prevIndex]);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  if (loading) return <p className="text-sm text-center text-gray-500">Loading car...</p>;
  if (error || !car) return <p className="text-sm text-center text-red-500">{error || 'Car not found.'}</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <div className="relative w-full overflow-hidden rounded-2xl shadow-xl">
        {car.images && car.images.length > 0 ? (
          <div className="relative">
            <div className="flex overflow-x-auto space-x-4 no-scrollbar">
              {car.images.map((image, index) => (
                <img
                  key={index}
                  src={`http://127.0.0.1:8000${image}`}
                  alt={`Car Image ${index}`}
                  className="w-full h-[450px] object-cover transition-transform duration-500 cursor-pointer rounded-lg"
                  onClick={() => openModal(index)}
                />
              ))}
            </div>
            <button
              onClick={handleToggleFavorite}
              disabled={toggling}
              className="absolute top-5 right-5 bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition"
            >
              {car.is_favorite ? '❤️' : '🤍'}
            </button>
          </div>
        ) : (
          <div className="h-[450px] bg-gray-200 flex items-center justify-center text-gray-500">
            No image available
          </div>
        )}
      </div>
      <div className="flex flex-col md:flex-row md:justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{car.title}</h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 mt-1">
            {car.make} {car.model} • {car.year}
          </p>
        </div>
        <div className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-4 md:mt-0">
          €{car.price}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Fuel Type', value: car.fuel_type || 'N/A' },
          { label: 'Transmission', value: car.transmission || 'N/A' },
          { label: 'Mileage', value: `${car.mileage} km` },
          { label: 'Year', value: car.year },
        ].map((spec) => (
          <div key={spec.label} className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md hover:shadow-lg transition">
            <div className="text-xs text-gray-400">{spec.label}</div>
            <div className="mt-1 font-medium text-gray-900 dark:text-gray-200">{spec.value}</div>
          </div>
        ))}
      </div>
      {car.description && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
          <h2 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Description</h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">{car.description}</p>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg p-5 shadow-md">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Seller Information</h3>
          {dealer ? (
            <>
              <p className="text-sm text-gray-500 dark:text-gray-400"><strong>Username:</strong> {dealer.username}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400"><strong>Phone:</strong> {dealer.phone_number || 'Not provided'}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400"><strong>Address:</strong> {dealer.address || 'Not provided'}</p>
            </>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">Loading dealer info...</p>
          )}
        </div>
      </div>
      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
          onClick={handleOverlayClick}
        >
          <div className="relative bg-gray-900 p-6 rounded-lg max-w-full max-h-[80vh] overflow-hidden">
            <img
              src={`http://127.0.0.1:8000${currentModalImage}`}
              alt="Full Size"
              className="max-w-full max-h-[80vh] object-contain"
            />
            <button
              onClick={handleModalPrevImage}
              className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition"
            >
              &#8249;
            </button>
            <button
              onClick={handleModalNextImage}
              className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition"
            >
              &#8250;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarDetailPage;
