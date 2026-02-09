import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiShield, FiCalendar } from 'react-icons/fi';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-base-200 p-4 md:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 md:mb-8">User Dashboard</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Welcome Card */}
          <div className="card bg-base-100 shadow-xl col-span-full">
            <div className="card-body">
              <h2 className="card-title text-2xl">
                Welcome back, {user?.name}! 👋
              </h2>
              <p className="text-base-content/70">
                You are logged in as a {user?.role} user.
              </p>
            </div>
          </div>

          {/* Profile Info Card */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h3 className="card-title">
                <FiUser className="text-primary" />
                Profile Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <FiUser className="text-info" />
                  <span className="font-medium">Name:</span>
                  <span>{user?.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiMail className="text-success" />
                  <span className="font-medium">Email:</span>
                  <span>{user?.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiShield className="text-warning" />
                  <span className="font-medium">Role:</span>
                  <span className="badge badge-primary">{user?.role}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Account Stats Card */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h3 className="card-title">
                <FiCalendar className="text-secondary" />
                Account Details
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-base-content/60">Member Since</p>
                  <p className="font-medium">{formatDate(user?.createdAt || new Date())}</p>
                </div>
                <div>
                  <p className="text-sm text-base-content/60">Account Status</p>
                  <p className="font-medium">
                    <span className="badge badge-success">Active</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h3 className="card-title">Quick Actions</h3>
              <div className="flex flex-col gap-2">
                <button 
                  className="btn btn-outline btn-sm"
                  onClick={() => navigate('/profile')}
                >
                  Edit Profile
                </button>
                <button 
                  className="btn btn-outline btn-sm"
                  onClick={() => navigate('/profile')}
                >
                  Change Password
                </button>
                {user?.role === 'admin' && (
                  <button 
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate('/admin')}
                  >
                    Go to Admin Panel
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Activity Section */}
        <div className="card bg-base-100 shadow-xl mt-6">
          <div className="card-body">
            <h3 className="card-title mb-4">Recent Activity</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>Activity</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Account Created</td>
                    <td>{formatDate(user?.createdAt || new Date())}</td>
                    <td>
                      <span className="badge badge-success">Completed</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Last Login</td>
                    <td>{formatDate(user?.lastLogin || new Date())}</td>
                    <td>
                      <span className="badge badge-info">Recent</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
