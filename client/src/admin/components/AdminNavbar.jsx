import { useLocation } from 'react-router-dom';
import { FiBell, FiUser, FiMoon, FiSun, FiMenu } from 'react-icons/fi'; // Added FiMenu
import { useTheme } from '../../context/ThemeContext';

const AdminNavbar = ({ onMenuClick }) => { // 1. Destructure onMenuClick
  const location = useLocation();
  const { darkMode, toggleTheme } = useTheme();

  const getPageTitle = () => {
    const path = location.pathname.split('/').pop();
    if (!path || path === 'admin') return 'Dashboard Overview';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <header className="bg-white dark:bg-[#1A1214] border-b border-gray-100 dark:border-white/5 h-20 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30 transition-colors">
      
      <div className="flex items-center gap-4">
        {/* 2. Hamburger Menu Button (Visible on mobile/tablet only) */}
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 text-brand-plum dark:text-white hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg"
        >
          <FiMenu size={24} />
        </button>

        {/* 3. Page Title */}
        <div>
          <h1 className="text-lg md:text-xl font-serif font-bold text-brand-plum dark:text-white truncate max-w-[150px] md:max-w-none">
            {getPageTitle()}
          </h1>
          <p className="hidden xs:block text-[10px] text-gray-400 uppercase tracking-widest font-medium">
            Admin Control Panel
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-6">
        <button className="relative p-2 text-gray-500 hover:text-brand-pink transition-colors">
          <FiBell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-brand-pink rounded-full border-2 border-white dark:border-[#1A1214]"></span>
        </button>

        <button 
          onClick={toggleTheme} 
          className="p-2 text-gray-500 hover:text-brand-plum dark:hover:text-white transition-colors outline-none"
        >
          {darkMode ? <FiSun size={20} className="text-yellow-500" /> : <FiMoon size={20} />}
        </button>

        <div className="hidden md:block h-8 w-[1px] bg-gray-100 dark:bg-white/10"></div>

        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-brand-plum dark:text-gray-200 group-hover:text-brand-pink transition-colors">
              Owner Name
            </p>
            <p className="text-[10px] text-brand-moss font-bold uppercase tracking-tighter">
              Super Admin
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-brand-plum flex items-center justify-center text-white border-2 border-brand-pink/20 overflow-hidden shrink-0">
            <FiUser size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;