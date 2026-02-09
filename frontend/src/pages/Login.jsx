import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiLock, FiAlertCircle } from 'react-icons/fi';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({
    email: '',
    password: '',
    general: ''
  });
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear field error when user types
    setErrors({ ...errors, [e.target.name]: '', general: '' });
  };

  const validateForm = () => {
    const newErrors = {
      email: '',
      password: '',
      general: ''
    };
    let isValid = true;

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Clear previous errors
    setErrors({ email: '', password: '', general: '' });

    // Validate form
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await login(formData);
      navigate('/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      
      // Handle different error types
      if (err.response) {
        const serverError = err.response.data?.message || 'Login failed';
        
        // Check for specific error messages
        if (serverError.toLowerCase().includes('email')) {
          setErrors(prev => ({ ...prev, email: serverError }));
        } else if (serverError.toLowerCase().includes('password') || 
                   serverError.toLowerCase().includes('credential')) {
          setErrors(prev => ({ 
            ...prev, 
            general: 'Invalid email or password. Please try again.' 
          }));
        } else {
          setErrors(prev => ({ ...prev, general: serverError }));
        }
      } else if (err.request) {
        setErrors(prev => ({ 
          ...prev, 
          general: 'Cannot connect to server. Please check if backend is running.' 
        }));
      } else {
        setErrors(prev => ({ 
          ...prev, 
          general: 'An unexpected error occurred. Please try again.' 
        }));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-3xl font-bold text-center justify-center mb-6">
            Welcome Back
          </h2>

          {errors.general && (
            <div className="alert alert-error mb-4">
              <FiAlertCircle />
              <span>{errors.general}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <label className={`input input-bordered flex items-center gap-2 ${errors.email ? 'input-error' : ''}`}>
                <FiMail />
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  className="grow"
                  value={formData.email}
                  onChange={handleChange}
                />
              </label>
              {errors.email && (
                <label className="label">
                  <span className="label-text-alt text-error flex items-center gap-1">
                    <FiAlertCircle className="text-sm" />
                    {errors.email}
                  </span>
                </label>
              )}
            </div>

            {/* Password Field */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <label className={`input input-bordered flex items-center gap-2 ${errors.password ? 'input-error' : ''}`}>
                <FiLock />
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  className="grow"
                  value={formData.password}
                  onChange={handleChange}
                />
              </label>
              {errors.password && (
                <label className="label">
                  <span className="label-text-alt text-error flex items-center gap-1">
                    <FiAlertCircle className="text-sm" />
                    {errors.password}
                  </span>
                </label>
              )}
            </div>

            <div className="form-control mt-6">
              <button
                type="submit"
                className={`btn btn-primary ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </div>
          </form>

          <div className="divider">OR</div>

          <p className="text-center text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="link link-primary">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;