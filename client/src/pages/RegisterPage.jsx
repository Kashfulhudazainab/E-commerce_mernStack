import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registration Attempt:", formData);
    // Future: Connect to your MERN backend here
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] px-4">
      <div className="w-full max-w-md bg-white dark:bg-[#2D1F22] p-8 rounded-3xl shadow-xl border border-brand-moss/10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif font-bold text-brand-plum dark:text-brand-pink">Create Account</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">Join LuxeJewels for exclusive jewelry updates</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="relative">
            <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-moss" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-brand-plum/30 focus:border-brand-pink outline-none transition-all dark:bg-[#1A1214] dark:text-white"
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
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-brand-plum/30 focus:border-brand-pink outline-none transition-all dark:bg-[#1A1214] dark:text-white"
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
              className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 dark:border-brand-plum/30 focus:border-brand-pink outline-none transition-all dark:bg-[#1A1214] dark:text-white"
              onChange={handleChange}
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-pink"
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            className="w-full bg-brand-plum text-white py-3 rounded-xl font-bold shadow-lg hover:bg-brand-moss transition-all transform hover:-translate-y-0.5"
          >
            Sign Up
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