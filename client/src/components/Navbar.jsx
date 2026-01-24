import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiShoppingBag, FiUser, FiSun, FiMoon, FiLogOut, FiSettings } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext'; // Import useCart for the badge

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { darkMode, toggleTheme } = useTheme();
  const { user, logout, isAdmin } = useAuth();
  const { cart } = useCart(); // Get cart items for the counter
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Earrings', path: '/category/earrings' },
    { name: 'Necklaces', path: '/category/necklaces' },
    { name: 'Rings', path: '/category/rings' },
    { name: 'Bracelets', path: '/category/bracelets' }
  ];

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/login');
  };

  const linkStyles = ({ isActive }) => 
    `transition-all duration-300 font-medium hover:underline decoration-brand-pink underline-offset-8 flex items-center gap-1 ${
      isActive 
        ? 'text-brand-pink dark:text-brand-mint' 
        : 'text-brand-plum dark:text-gray-200 hover:text-brand-pink'
    }`;

  return (
    <nav className="bg-white dark:bg-[#1A1214] shadow-sm sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          <Link to="/" className="text-2xl font-serif font-bold text-brand-plum dark:text-brand-pink tracking-tight">
            LUXE<span className="font-light italic">Jewels</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <NavLink key={link.name} to={link.path} className={linkStyles}>
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Icons & Theme Toggle */}
          <div className="flex items-center space-x-4">
            
            {/* Admin Dashboard Link */}
            {isAdmin && (
              <NavLink to="/admin" className={`hidden md:flex ${linkStyles}`}>
                <FiSettings className="animate-spin-slow" /> Dashboard
              </NavLink>
            )}

            <button onClick={toggleTheme} className="p-2 text-brand-plum dark:text-brand-mint hover:scale-110 transition-transform">
              {darkMode ? <FiSun size={22} /> : <FiMoon size={22} />}
            </button>
            
            {user ? (
              <div className="flex items-center gap-2">
                {/* Profile Link - Shown to normal logged-in users */}
                {!isAdmin && (
                  <NavLink to="/profile" className={`hidden md:flex relative ${linkStyles}`}>
                    <FiUser size={22} /> <span className="hidden lg:inline">Profile</span>
                  </NavLink>
                )}

                <button 
                  onClick={handleLogout}
                  className="p-2 hidden md:flex  text-brand-plum dark:text-gray-200 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <FiLogOut size={22} />
                </button>
              </div>
            ) : (
              <NavLink to="/login" className={linkStyles}>
                <FiUser size={22} />
              </NavLink>
            )}

            {/* Cart Icon with Dynamic Badge */}
            <NavLink to="/cart" className={`hidden md:flex relative ${linkStyles}`}>
              <FiShoppingBag size={22} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-pink text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </NavLink>

            <button className="md:hidden p-2 text-brand-plum dark:text-gray-200" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

     {/* Mobile Sidebar */}
{/* Mobile Sidebar */}
{isOpen && (
  <div className="md:hidden fixed inset-0 z-[60] flex flex-col bg-white dark:bg-[#1A1214] transition-colors duration-300">
    
    {/* 1. Header inside Menu (to allow closing) */}
    <div className="flex justify-between items-center h-20 px-4 border-b dark:border-white/10">
      <Link to="/" onClick={() => setIsOpen(false)} className="text-2xl font-serif font-bold text-brand-plum dark:text-brand-pink">
        LUXE<span className="font-light italic">Jewels</span>
      </Link>
      <button onClick={() => setIsOpen(false)} className="p-2 text-brand-plum dark:text-gray-200">
        <FiX size={28} />
      </button>
    </div>

    {/* 2. Scrollable Content Area */}
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1 scrollbar-hide">
      
      {/* Category Links */}
      {navLinks.map((link) => (
        <NavLink
          key={link.name}
          to={link.path}
          onClick={() => setIsOpen(false)}
          className={({ isActive }) => `block px-3 py-4 border-b border-gray-50 dark:border-white/5 font-medium text-lg ${
            isActive ? 'text-brand-pink' : 'text-brand-plum dark:text-gray-200'
          }`}
        >
          {link.name}
        </NavLink>
      ))}
      
      {/* User Actions */}
      {user ? (
        <>
          {!isAdmin && (
            <NavLink 
              to="/profile" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 border-b border-gray-50 dark:border-white/5 text-brand-plum dark:text-gray-200 font-medium flex items-center gap-2 text-lg"
            >
              <FiUser size={20} /> My Profile
            </NavLink>
          )}

          <button 
            onClick={handleLogout}
            className="w-full text-left px-3 py-4 border-b border-gray-50 dark:border-white/5 text-brand-plum dark:text-gray-200 font-medium flex items-center gap-2 hover:text-red-500 transition-colors text-lg"
          >
            <FiLogOut size={20} /> Logout
          </button>
        </>
      ) : (
        <NavLink 
          to="/login" 
          onClick={() => setIsOpen(false)}
          className="block px-3 py-4 border-b border-gray-50 dark:border-white/5 text-brand-plum dark:text-gray-200 font-medium flex items-center gap-2 text-lg"
        >
          <FiUser size={20} /> Login / Register
        </NavLink>
      )}

      {/* Admin Link */}
      {isAdmin && (
        <NavLink 
          to="/admin" 
          onClick={() => setIsOpen(false)} 
          className="block px-3 py-4 text-brand-pink font-bold border-b border-brand-pink/20 flex items-center gap-2 text-lg"
        >
          <FiSettings /> Admin Dashboard
        </NavLink>
      )}

      {/* Cart Link */}
      <NavLink 
        to="/cart" 
        onClick={() => setIsOpen(false)}
        className="block px-3 py-4 text-brand-plum dark:text-gray-200 font-medium flex items-center gap-2 relative text-lg"
      >
        <div className="relative">
          <FiShoppingBag size={20} />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-brand-pink text-white text-[9px] rounded-full h-4 w-4 flex items-center justify-center font-bold">
              {cart.length}
            </span>
          )}
        </div>
        My Bag
      </NavLink>
    </div>
  </div>
)}
    </nav>
  );
};

export default Navbar;