import { useState } from 'react';
import Input from './Input';
import Textarea from './Textarea';

function ProfileSidebar({
  user,
  loading,
  editing,
  setEditing,
  description,
  setDescription,
  collegeName,
  setCollegeName,
  city,
  setCity,
  saving,
  error,
  success,
  onSave,
  onCancel,
}) {
  const headline = user?.description || 'Add a headline to tell people what you do';
  const location = user?.city || 'Add location';

  if (loading) {
    return (
      <aside className="space-y-2">
        <div className="bg-white rounded-lg border border-gray-300 overflow-hidden p-8 text-center text-sm text-gray-500">
          Loading...
        </div>
      </aside>
    );
  }

  return (
    <>
      <aside className="space-y-2">
        <div className="bg-white rounded-lg border border-gray-300 overflow-hidden text-center">
          <div
            className="h-[56px] bg-cover bg-center"
            style={{
              backgroundImage:
                'linear-gradient(135deg, #dce6f1 0%, #b8cce0 50%, #8fa9c4 100%)',
            }}
          />
          <div className="px-3 pb-3">
            <div className="-mt-[38px] mb-2 flex justify-center">
              <div className="w-[72px] h-[72px] rounded-full bg-white border-2 border-white shadow-sm flex items-center justify-center text-2xl font-semibold text-[#0a66c2] ring-2 ring-green-500">
                {user?.firstName?.[0]}
                {user?.lastName?.[0]}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setEditing(true)}
              className="text-base font-semibold text-gray-900 hover:text-[#0a66c2] hover:underline leading-tight"
            >
              {user?.firstName} {user?.lastName}
            </button>

            <p className="text-xs text-gray-600 mt-1 px-1 line-clamp-2 leading-snug">{headline}</p>
            <p className="text-xs text-gray-500 mt-1">{location}</p>

            {user?.collegeName && (
              <p className="text-xs text-gray-500 mt-0.5">{user.collegeName}</p>
            )}

            <button
              type="button"
              onClick={() => setEditing(true)}
              className="mt-3 w-full py-1 text-sm font-semibold text-gray-600 border border-gray-500 rounded-full hover:bg-gray-50 hover:border-gray-900 transition-colors"
            >
              {user?.description ? 'Edit profile' : 'Add profile info'}
            </button>
          </div>

          <div className="border-t border-gray-200 px-3 py-2 text-left">
            <div className="flex justify-between items-center py-1">
              <span className="text-xs text-gray-600">Profile viewers</span>
              <span className="text-xs font-semibold text-[#0a66c2]">19</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-xs text-gray-600">Post impressions</span>
              <span className="text-xs font-semibold text-[#0a66c2]">106</span>
            </div>
          </div>

          <div className="border-t border-gray-200 px-3 py-2">
            <p className="text-xs text-gray-600 text-left">
              Try Premium for ₹0
            </p>
            <p className="text-[10px] text-gray-500 text-left mt-0.5">
              1-month free trial. Cancel anytime.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-300 py-2">
          {['Saved items', 'Groups', 'Newsletters', 'Events'].map((item) => (
            <button
              key={item}
              type="button"
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 text-left"
            >
              <span className="w-5 h-5 bg-gray-200 rounded shrink-0" />
              {item}
            </button>
          ))}
        </div>
      </aside>

      {editing && (
        <EditProfileModal
          description={description}
          setDescription={setDescription}
          collegeName={collegeName}
          setCollegeName={setCollegeName}
          city={city}
          setCity={setCity}
          saving={saving}
          error={error}
          success={success}
          onSave={onSave}
          onCancel={onCancel}
        />
      )}
    </>
  );
}

function EditProfileModal({
  description,
  setDescription,
  collegeName,
  setCollegeName,
  city,
  setCity,
  saving,
  error,
  success,
  onSave,
  onCancel,
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Edit profile</h2>
          <button
            type="button"
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        <form onSubmit={onSave} className="p-6">
          {success && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 text-sm rounded-md">
              {success}
            </div>
          )}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-md">
              {error}
            </div>
          )}

          <Textarea
            label="Headline / Description"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Aspiring Java Backend Developer"
          />
          <Input
            label="College name"
            id="collegeName"
            value={collegeName}
            onChange={(e) => setCollegeName(e.target.value)}
            placeholder="e.g. Cocsit"
            required={false}
          />
          <Input
            label="City"
            id="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Latur"
            required={false}
          />

          <div className="flex gap-3 mt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 bg-[#0a66c2] text-white text-sm font-semibold rounded-full hover:bg-[#004182] transition-colors disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 text-sm font-semibold text-gray-600 border border-gray-300 rounded-full hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfileSidebar;
