import { Link } from 'react-router-dom';
import { FiSearch, FiArrowLeft } from 'react-icons/fi';

const NotFoundPage = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-white dark:bg-[#120B0D]">
      <div className="max-w-md w-full text-center">
        {/* Artistic 404 Header */}
        <div className="relative mb-8">
          <h1 className="text-[12rem] font-serif font-bold text-gray-100 dark:text-white/5 leading-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <FiSearch className="text-brand-pink text-6xl opacity-20 animate-pulse" />
          </div>
        </div>

        {/* Messaging */}
        <h2 className="text-3xl font-serif font-bold text-brand-plum dark:text-white mb-4">
          Piece Not Found
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
          The collection or masterpiece you are looking for seems to have been moved or no longer exists in our vault.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 bg-brand-plum dark:bg-brand-pink text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-brand-moss transition-all transform hover:-translate-y-1 shadow-xl"
          >
            <FiArrowLeft /> Return to Boutique
          </Link>
          
          <Link
            to="/home"
            className="text-brand-plum dark:text-gray-400 font-bold hover:underline py-2"
          >
            Browse All Collections
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;