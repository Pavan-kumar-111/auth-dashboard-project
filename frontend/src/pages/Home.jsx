import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiShield, FiLock, FiUsers, FiZap } from 'react-icons/fi';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-base-200">
      {/* Hero Section */}
      <div className="hero min-h-screen" style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="hero-overlay bg-opacity-60"></div>
        <div className="hero-content text-center text-neutral-content p-4">
          <div className="max-w-sm md:max-w-md">
            <h1 className="mb-4 md:mb-5 text-3xl md:text-4xl lg:text-5xl font-bold">
              <FiShield className="inline-block mb-2" /> Auth Dashboard
            </h1>
            <p className="mb-4 md:mb-5 text-base md:text-lg lg:text-xl">
              Secure, role-based authentication system with beautiful UI powered by DaisyUI
            </p>
            {!isAuthenticated ? (
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Link to="/register" className="btn btn-primary btn-sm md:btn-md lg:btn-lg">
                  Get Started
                </Link>
                <Link to="/login" className="btn btn-outline btn-sm md:btn-md lg:btn-lg text-white hover:bg-white hover:text-primary">
                  Login
                </Link>
              </div>
            ) : (
              <Link to="/dashboard" className="btn btn-primary btn-lg">
                Go to Dashboard
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-8 md:mb-10 lg:mb-12">Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            <div className="card bg-base-200 shadow-xl">
              <div className="card-body items-center text-center">
                <FiLock className="text-6xl text-primary mb-4" />
                <h3 className="card-title">Secure Authentication</h3>
                <p>JWT-based authentication with bcrypt password hashing</p>
              </div>
            </div>

            <div className="card bg-base-200 shadow-xl">
              <div className="card-body items-center text-center">
                <FiShield className="text-6xl text-secondary mb-4" />
                <h3 className="card-title">Role-Based Access</h3>
                <p>Granular permissions with user and admin roles</p>
              </div>
            </div>

            <div className="card bg-base-200 shadow-xl">
              <div className="card-body items-center text-center">
                <FiUsers className="text-6xl text-accent mb-4" />
                <h3 className="card-title">User Management</h3>
                <p>Complete CRUD operations for managing users</p>
              </div>
            </div>

            <div className="card bg-base-200 shadow-xl">
              <div className="card-body items-center text-center">
                <FiZap className="text-6xl text-success mb-4" />
                <h3 className="card-title">Modern UI</h3>
                <p>Beautiful, responsive interface with DaisyUI components</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="py-20 px-8 bg-base-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Built With</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body items-center">
                <h3 className="font-bold">React</h3>
                <p className="text-sm text-center">Frontend Library</p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body items-center">
                <h3 className="font-bold">Node.js</h3>
                <p className="text-sm text-center">Backend Runtime</p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body items-center">
                <h3 className="font-bold">Express</h3>
                <p className="text-sm text-center">Web Framework</p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body items-center">
                <h3 className="font-bold">DaisyUI</h3>
                <p className="text-sm text-center">UI Components</p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body items-center">
                <h3 className="font-bold">MongoDB</h3>
                <p className="text-sm text-center">Database</p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body items-center">
                <h3 className="font-bold">JWT</h3>
                <p className="text-sm text-center">Authentication</p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body items-center">
                <h3 className="font-bold">Tailwind</h3>
                <p className="text-sm text-center">CSS Framework</p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body items-center">
                <h3 className="font-bold">Vite</h3>
                <p className="text-sm text-center">Build Tool</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
