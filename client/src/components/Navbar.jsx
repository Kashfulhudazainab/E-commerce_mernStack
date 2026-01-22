import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom'; // Changed Link to NavLink for links
import { FiMenu, FiX, FiShoppingBag, FiUser, FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { darkMode, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Earrings', path: '/category/earrings' },
    { name: 'Necklaces', path: '/category/necklaces' },
    { name: 'Rings', path: '/category/rings' },
    { name: 'Bracelets', path: '/category/bracelets' }
  ];

  // Helper function to handle active link styling
  const linkStyles = ({ isActive }) => 
    `transition-all duration-300 font-medium hover:underline decoration-brand-pink underline-offset-8 ${
      isActive 
        ? 'text-brand-pink dark:text-brand-mint' // Color when clicked/active
        : 'text-brand-plum dark:text-gray-200 hover:text-brand-pink' // Normal/Hover color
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
              <NavLink 
                key={link.name} 
                to={link.path} 
                className={linkStyles}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Icons & Theme Toggle */}
          <div className="flex items-center space-x-4">
            <button onClick={toggleTheme} className="p-2 text-brand-plum dark:text-brand-mint hover:scale-110 transition-transform">
              {darkMode ? <FiSun size={22} /> : <FiMoon size={22} />}
            </button>
            
            <NavLink to="/login" className={linkStyles}>
              <FiUser size={22} />
            </NavLink>

            <NavLink to="/cart" className={`relative ${linkStyles}`}>
              <FiShoppingBag size={22} />
              <span className="absolute -top-1 -right-1 bg-brand-pink text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                0
              </span>
            </NavLink>

            <button 
              className="md:hidden p-2 text-brand-plum dark:text-gray-200"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-[#2D1F22] border-t dark:border-brand-plum shadow-lg animate-fadeIn">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => `block px-3 py-4 border-b border-gray-50 dark:border-brand-plum/20 font-medium ${
                  isActive ? 'text-brand-pink' : 'text-brand-plum dark:text-gray-200'
                }`}
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;