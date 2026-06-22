import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import * as profileService from '../services/profileService';
import Navbar from '../components/Navbar';
import ProfileSidebar from '../components/ProfileSidebar';
import Feed from '../components/Feed';
import RightSidebar from '../components/RightSidebar';

function Home() {
  const { user, updateUser } = useAuth();
  const [description, setDescription] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [city, setCity] = useState('');
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const { user: profile } = await profileService.getProfile();
        setDescription(profile.description || '');
        setCollegeName(profile.collegeName || '');
        setCity(profile.city || '');
        updateUser(profile);
      } catch {
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [updateUser]);

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const { user: updated } = await profileService.updateProfile({
        description,
        collegeName,
        city,
      });
      updateUser(updated);
      setEditing(false);
      setSuccess('Profile updated successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setDescription(user?.description || '');
    setCollegeName(user?.collegeName || '');
    setCity(user?.city || '');
    setEditing(false);
    setError('');
    setSuccess('');
  };

  return (
    <div className="min-h-screen bg-[#f3f2ef]">
      <Navbar />

      <main className="max-w-[1128px] mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[225px_1fr_300px] gap-6 items-start">
          <ProfileSidebar
            user={user}
            loading={loading}
            editing={editing}
            setEditing={setEditing}
            description={description}
            setDescription={setDescription}
            collegeName={collegeName}
            setCollegeName={setCollegeName}
            city={city}
            setCity={setCity}
            saving={saving}
            error={error}
            success={success}
            onSave={handleSave}
            onCancel={handleCancel}
          />

          <div className="min-w-0">
            <Feed />
          </div>

          <div className="hidden lg:block">
            <RightSidebar />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;
