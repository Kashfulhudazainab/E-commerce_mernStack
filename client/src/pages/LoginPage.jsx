import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiLock, FiAlertCircle, FiArrowRight } from 'react-icons/fi';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect back to where they were going, or to home
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const result = await login({ email, password });

    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.message || 'Invalid credentials. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-white dark:bg-[#120B0D] px-4 py-12 transition-colors">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-serif font-bold text-brand-plum dark:text-white mb-2">
            Welcome <span className="italic font-light">Back</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Sign in to access your boutique account.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 flex items-center gap-3 text-red-700 dark:text-red-400 text-sm">
            <FiAlertCircle className="flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-brand-plum dark:text-gray-400 mb-2">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                <FiMail />
              </span>
              <input
                type="email"
                required
                className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-white/5 border border-transparent focus:border-brand-pink dark:focus:border-brand-pink rounded-xl outline-none transition-all dark:text-white"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-brand-plum dark:text-gray-400">
                Password
              </label>
              <Link to="/forgot-password" size={12} className="text-[10px] text-brand-pink hover:underline">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                <FiLock />
              </span>
              <input
                type="password"
                required
                className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-white/5 border border-transparent focus:border-brand-pink dark:focus:border-brand-pink rounded-xl outline-none transition-all dark:text-white"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-plum dark:bg-brand-pink text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {isSubmitting ? "Authenticating..." : "Sign In"}
            {!isSubmitting && <FiArrowRight />}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-brand-plum dark:text-brand-pink font-bold hover:underline">
              Register Now
            </Link>
          </p>
        </div>

        {/* Quick Test Helper (Optional - Remove for Production) */}
        <div className="mt-12 pt-8 border-t border-gray-100 dark:border-white/5">
          <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest mb-4">Development Access</p>
          <button 
            onClick={() => { setEmail('admin@boutique.com'); setPassword('admin123'); }}
            className="w-full py-2 border border-dashed border-gray-300 dark:border-white/20 rounded-lg text-xs text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
          >
            Fill Admin Credentials
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;