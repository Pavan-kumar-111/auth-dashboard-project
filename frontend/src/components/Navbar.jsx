import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiLogOut, FiShield } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="navbar bg-base-200 shadow-lg px-2 md:px-4">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-sm md:text-lg lg:text-xl">
          <FiShield className="mr-2" />
          Auth Dashboard
        </Link>
      </div>
      <div className="flex-none">
        {user ? (
          <>
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar placeholder">
                <div className="bg-primary text-primary-content rounded-full w-10">
                  <span className="text-xl">{user.name?.charAt(0).toUpperCase()}</span>
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-[1] p-3 md:p-4 shadow-xl bg-gradient-to-b from-base-100 to-base-200 rounded-lg w-48 md:w-56"
              >
                <li className="menu-title mb-2">
                  <span className="text-base-content font-bold text-lg">{user.name}</span>
                  <span className="badge badge-sm badge-primary text-white">{user.role}</span>
                </li>
                <li className="rounded-md hover:bg-primary hover:bg-opacity-10 transition-colors">
                  <Link to="/dashboard" className="text-base-content hover:text-primary font-medium py-2">
                    <FiUser className="mr-2" />
                    Dashboard
                  </Link>
                </li>
                {isAdmin && (
                  <li className="rounded-md hover:bg-success hover:bg-opacity-10 transition-colors">
                    <Link to="/admin" className="text-base-content hover:text-success font-medium py-2">
                      <FiShield className="mr-2" />
                      Admin Panel
                    </Link>
                  </li>
                )}
                <li className="rounded-md hover:bg-info hover:bg-opacity-10 transition-colors">
                  <Link to="/profile" className="text-base-content hover:text-info font-medium py-2">
                    <FiUser className="mr-2" />
                    Profile
                  </Link>
                </li>
                <div className="divider my-2"></div>
                <li className="rounded-md hover:bg-error hover:bg-opacity-10 transition-colors">
                  <button onClick={handleLogout} className="text-base-content hover:text-error font-medium py-2">
                    <FiLogOut className="mr-2" />
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </>
        ) : (
          <div className="flex gap-3 px-2">
            <Link to="/login" className="btn btn-ghost btn-sm md:btn-md">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm md:btn-md">
              Register
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
