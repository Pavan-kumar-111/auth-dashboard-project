import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiLock, FiAlertCircle } from 'react-icons/fi';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    general: ''
  });
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear field error when user types
    setErrors({ ...errors, [e.target.name]: '', general: '' });
  };

  const validateForm = () => {
    const newErrors = {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      general: ''
    };
    let isValid = true;

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
      isValid = false;
    }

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

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
      isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Clear previous errors
    setErrors({ name: '', email: '', password: '', confirmPassword: '', general: '' });

    // Validate form
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...registerData } = formData;
      await register(registerData);
      navigate('/dashboard');
    } catch (err) {
      console.error('Registration error:', err);
      
      // Handle different error types
      if (err.response) {
        const serverError = err.response.data?.message || 'Registration failed';
        
        // Check for specific error messages
        if (serverError.toLowerCase().includes('email') && 
            serverError.toLowerCase().includes('exist')) {
          setErrors(prev => ({ 
            ...prev, 
            email: 'This email is already registered. Please use a different email or login.' 
          }));
        } else if (serverError.toLowerCase().includes('email')) {
          setErrors(prev => ({ ...prev, email: serverError }));
        } else if (serverError.toLowerCase().includes('name')) {
          setErrors(prev => ({ ...prev, name: serverError }));
        } else if (serverError.toLowerCase().includes('password')) {
          setErrors(prev => ({ ...prev, password: serverError }));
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
            Create Account
          </h2>

          {errors.general && (
            <div className="alert alert-error mb-4">
              <FiAlertCircle />
              <span>{errors.general}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Full Name</span>
              </label>
              <label className={`input input-bordered flex items-center gap-2 ${errors.name ? 'input-error' : ''}`}>
                <FiUser />
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  className="grow"
                  value={formData.name}
                  onChange={handleChange}
                />
              </label>
              {errors.name && (
                <label className="label">
                  <span className="label-text-alt text-error flex items-center gap-1">
                    <FiAlertCircle className="text-sm" />
                    {errors.name}
                  </span>
                </label>
              )}
            </div>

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

            {/* Confirm Password Field */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Confirm Password</span>
              </label>
              <label className={`input input-bordered flex items-center gap-2 ${errors.confirmPassword ? 'input-error' : ''}`}>
                <FiLock />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  className="grow"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
              </label>
              {errors.confirmPassword && (
                <label className="label">
                  <span className="label-text-alt text-error flex items-center gap-1">
                    <FiAlertCircle className="text-sm" />
                    {errors.confirmPassword}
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
                {loading ? 'Creating account...' : 'Register'}
              </button>
            </div>
          </form>

          <div className="divider">OR</div>

          <p className="text-center text-sm">
            Already have an account?{' '}
            <Link to="/login" className="link link-primary">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;