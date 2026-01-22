import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi';
import { registerUser } from '../api'; // 1. Import your API helper

const RegisterPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // 2. Simple Client-side Validation
    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match");
    }

    if (formData.password.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    setLoading(true);
    try {
      // 3. Call Backend API
      await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      // 4. Success: Redirect to login
      alert("Account created successfully! Please log in.");
      navigate('/login');
    } catch (err) {
      setError(err.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] px-4 py-12 bg-white dark:bg-[#120B0D]">
      <div className="w-full max-w-md bg-white dark:bg-[#2D1F22] p-8 rounded-3xl shadow-xl border border-brand-moss/10 transition-colors">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif font-bold text-brand-plum dark:text-brand-pink">Create Account</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">Join LuxeJewels for exclusive jewelry updates</p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-xs flex items-center gap-2">
            <FiAlertCircle /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div className="relative">
            <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-moss" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-brand-plum/30 focus:border-brand-pink outline-none transition-all dark:bg-[#1A1214] dark:text-white text-sm"
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div className="relative">
            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-moss" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-brand-plum/30 focus:border-brand-pink outline-none transition-all dark:bg-[#1A1214] dark:text-white text-sm"
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-moss" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create Password"
              required
              className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 dark:border-brand-plum/30 focus:border-brand-pink outline-none transition-all dark:bg-[#1A1214] dark:text-white text-sm"
              onChange={handleChange}
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-moss" />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-brand-plum/30 focus:border-brand-pink outline-none transition-all dark:bg-[#1A1214] dark:text-white text-sm"
              onChange={handleChange}
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-brand-plum dark:bg-brand-pink text-white py-3 rounded-xl font-bold shadow-lg hover:bg-brand-moss transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:translate-y-0"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center mt-6 text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-pink font-bold hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;