import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle, FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import { registerUser } from '../api';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false); // New State
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match");
    }

    setLoading(true);
    try {
      await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      
      // Success: Show Success UI instead of alert
      setIsRegistered(true);
    } catch (err) {
      setError(err.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // --- SUCCESS VIEW ---
  if (isRegistered) {
    return (
      <div className="flex justify-center items-center min-h-[80vh] px-4 py-12 bg-white dark:bg-[#120B0D]">
        <div className="w-full max-w-md bg-white dark:bg-[#2D1F22] p-10 rounded-[2.5rem] shadow-2xl border border-brand-moss/10 text-center animate-in zoom-in duration-500">
          <div className="w-20 h-20 bg-brand-pink/10 text-brand-pink rounded-full flex items-center justify-center mx-auto mb-6">
            <FiCheckCircle size={40} className="animate-bounce-slow" />
          </div>
          
          <h2 className="text-3xl font-serif font-bold text-brand-plum dark:text-white mb-3">Welcome to the Club</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            Your account for <span className="text-brand-pink font-bold">{formData.email}</span> has been created. You can now access our exclusive collections.
          </p>

          <Link 
            to="/login" 
            className="w-full bg-brand-plum dark:bg-brand-pink text-white py-4 rounded-xl font-bold shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group"
          >
            Go to Login <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    );
  }

  // --- REGISTRATION FORM VIEW ---
  return (
    <div className="flex justify-center items-center min-h-[80vh] px-4 py-12 bg-white dark:bg-[#120B0D]">
      <div className="w-full max-w-md bg-white dark:bg-[#2D1F22] p-8 rounded-3xl shadow-xl border border-brand-moss/10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif font-bold text-brand-plum dark:text-brand-pink">Create Account</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">Join LuxeJewels for exclusive jewelry updates</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-xs flex items-center gap-2">
            <FiAlertCircle /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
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

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-brand-plum dark:bg-brand-pink text-white py-3 rounded-xl font-bold shadow-lg hover:bg-brand-moss transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:translate-y-0"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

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