import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import authService from '../services/authService';
import { FiUser, FiMail, FiLock, FiSave, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setLoading(true);

    try {
      const updateData = {
        name: formData.name,
        email: formData.email,
      };

      const response = await authService.updateProfile(updateData);
      updateUser(response.data);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update profile',
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }

    if (formData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      return;
    }

    setLoading(true);

    try {
      await authService.updateProfile({ password: formData.newPassword });
      setMessage({ type: 'success', text: 'Password updated successfully!' });
      setFormData({ ...formData, password: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update password',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 md:mb-8">Profile Settings</h1>

        {message.text && (
          <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'} mb-6`}>
            {message.type === 'success' ? <FiCheckCircle /> : <FiAlertCircle />}
            <span>{message.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
          {/* Profile Information */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title mb-4">
                <FiUser className="text-primary" />
                Profile Information
              </h2>
              <form onSubmit={handleProfileUpdate} className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Full Name</span>
                  </label>
                  <label className="input input-bordered flex items-center gap-2">
                    <FiUser className="text-info" />
                    <input
                      type="text"
                      name="name"
                      placeholder="John Doe"
                      className="grow"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </label>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email</span>
                  </label>
                  <label className="input input-bordered flex items-center gap-2">
                    <FiMail className="text-success" />
                    <input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      className="grow"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </label>
                </div>

                <div className="form-control mt-6">
                  <button
                    type="submit"
                    className={`btn btn-primary ${loading ? 'loading' : ''}`}
                    disabled={loading}
                  >
                    <FiSave className="mr-2" />
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Change Password */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title mb-4">
                <FiLock className="text-secondary" />
                Change Password
              </h2>
              <form onSubmit={handlePasswordUpdate} className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">New Password</span>
                  </label>
                  <label className="input input-bordered flex items-center gap-2">
                    <FiLock />
                    <input
                      type="password"
                      name="newPassword"
                      placeholder="••••••••"
                      className="grow"
                      value={formData.newPassword}
                      onChange={handleChange}
                      minLength={6}
                    />
                  </label>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Confirm New Password</span>
                  </label>
                  <label className="input input-bordered flex items-center gap-2">
                    <FiLock />
                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder="••••••••"
                      className="grow"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      minLength={6}
                    />
                  </label>
                </div>

                <div className="form-control mt-6">
                  <button
                    type="submit"
                    className={`btn btn-secondary ${loading ? 'loading' : ''}`}
                    disabled={loading}
                  >
                    <FiSave className="mr-2" />
                    {loading ? 'Updating...' : 'Update Password'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Account Info */}
        <div className="card bg-base-100 shadow-xl mt-6">
          <div className="card-body">
            <h2 className="card-title mb-4">Account Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-base-content/60">Account Role</p>
                <p className="font-medium">
                  <span className="badge badge-primary">{user?.role}</span>
                </p>
              </div>
              <div>
                <p className="text-sm text-base-content/60">Member Since</p>
                <p className="font-medium">
                  {new Date(user?.createdAt || new Date()).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-base-content/60">Last Login</p>
                <p className="font-medium">
                  {new Date(user?.lastLogin || new Date()).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
