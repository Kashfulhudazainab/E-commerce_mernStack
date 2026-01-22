import { Link } from 'react-router-dom';

const LoginPage = () => {
  return (
    <div className="max-w-md mx-auto mt-16 p-8 bg-white dark:bg-[#2D1F22] rounded-3xl shadow-xl border border-brand-moss/10">
      <h2 className="text-2xl font-serif text-brand-plum dark:text-brand-pink text-center mb-8 font-bold">Welcome Back</h2>
      <form className="space-y-4">
        <input type="email" placeholder="Email" className="w-full p-3 rounded-xl border border-gray-200 focus:border-brand-pink outline-none dark:bg-[#1A1214]" />
        <input type="password" placeholder="Password" className="w-full p-3 rounded-xl border border-gray-200 focus:border-brand-pink outline-none dark:bg-[#1A1214]" />
        <button className="w-full bg-brand-plum text-white py-3 rounded-xl font-bold hover:bg-brand-moss transition-all">
          Sign In
        </button>
          <p className="text-center mt-6 text-sm text-gray-600 dark:text-gray-400">
          Don't have an account?{' '}
          <Link to="/" className="text-brand-pink font-bold hover:underline">
           REGISTER
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;