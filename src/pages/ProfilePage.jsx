import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:8000/api';

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState({
    phone_number: '',
    address: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const res = await fetch(`${API_BASE}/auth/profile/`, { credentials: 'include' });
        const data = await res.json();
        setProfileData({
          phone_number: data.user.phone_number || '',
          address: data.user.address || '',
        });
      } catch (err) {
        setError('Failed to load profile data');
      }
    };
    fetchProfileData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/update_profile/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData),
        credentials: 'include',
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Profile update failed');
      setError('');
      alert('Profile updated successfully');
    } catch (err) {
      setError(err.message || 'Profile update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'dealer') return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-semibold mb-4">My Profile</h1>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs text-slate-500">Phone Number</label>
          <input
            type="text"
            name="phone_number"
            value={profileData.phone_number}
            onChange={handleChange}
            className="w-full border dark:border-slate-700 rounded-lg px-3 py-2 text-sm dark:bg-gray-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-500">Address</label>
          <textarea
            name="address"
            value={profileData.address}
            onChange={handleChange}
            className="w-full border dark:border-slate-700 rounded-lg px-3 py-2 text-sm dark:bg-gray-900 dark:text-white"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-4 px-4 py-2 rounded-lg bg-indigo-600 text-white"
        >
          {loading ? 'Updating...' : 'Update Profile'}
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;
