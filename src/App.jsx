import { Routes, Route, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ListingsPage from './pages/ListingsPage';
import CarDetailPage from './pages/CarDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import FavoritesPage from './pages/FavoritesPage';
import AddCarPage from './pages/AddCarPage';
import MyCarsPage from './pages/MyCarsPage';
import EditCarPage from './pages/EditCarPage';
import ProfilePage from './pages/ProfilePage';

const App = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900 dark:text-white transition-colors">
      <header className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="AutoMarket Logo"
              className="w-10 h-10 object-contain rounded-full shadow-md"
            />
            <Link to="/" className="text-2xl font-bold text-white hover:text-indigo-300 transition-colors duration-300">
              AutoMarket
            </Link>
          </div>
          
          <nav className="flex items-center gap-6 text-sm font-semibold">
            <Link to="/cars" className="text-white hover:text-indigo-300 transition duration-300">Browse Cars</Link>
            {user && user.role === 'dealer' && (
              <>
                <Link to="/cars/new" className="text-white hover:text-indigo-300 transition duration-300">Add Car</Link>
                <Link to="/dealer/cars" className="text-white hover:text-indigo-300 transition duration-300">My Cars</Link>
              </>
            )}
            {user && <Link to="/favorites" className="text-white hover:text-indigo-300 transition duration-300">Favorites</Link>}

            <div className="border-l border-gray-300 h-6" />
            
            {user ? (
              <>
                <Link to="/profile" className="text-white hover:text-indigo-300 transition duration-300">
                  <span className="text-xs text-slate-300">{user.username} ({user.role})</span>
                </Link>
                <button
                  onClick={logout}
                  className="text-xs font-medium text-red-500 hover:text-red-600 transition duration-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-white hover:text-indigo-300 transition duration-300">Login</Link>
                <Link
                  to="/register"
                  className="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 transition duration-300"
                >
                  Sign up
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-6">
        <Routes>
          <Route path="/" element={<ListingsPage />} />
          <Route path="/cars" element={<ListingsPage />} />
          <Route path="/cars/:id" element={<CarDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} /> 
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/cars/new" element={<AddCarPage />} />
          <Route path="/dealer/cars" element={<MyCarsPage />} />
          <Route path="/cars/:id/edit" element={<EditCarPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
