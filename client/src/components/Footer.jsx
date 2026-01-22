import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram, FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcDiscover } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-[#1A1214] border-t border-brand-moss/20 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-brand-plum dark:text-brand-pink tracking-tight">
              LUXE<span className="font-light italic">Jewels</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
              We curate high-quality artificial jewelry that blends romantic elegance with natural beauty. Handcrafted designs for every special occasion.
            </p>
            <div className="flex space-x-4 pt-2">
              {[FaFacebookF, FaTwitter, FaYoutube, FaInstagram].map((Icon, index) => (
                <a key={index} href="#" className="w-10 h-10 rounded-full border border-brand-moss/30 flex items-center justify-center text-brand-plum dark:text-brand-mint hover:bg-brand-pink hover:text-white transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-brand-plum dark:text-brand-pink font-bold uppercase tracking-wider text-sm mb-6">Information</h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li><Link to="/about" className="hover:text-brand-pink transition-colors">About Us</Link></li>
              <li><Link to="/delivery" className="hover:text-brand-pink transition-colors">Delivery Information</Link></li>
              <li><Link to="/privacy" className="hover:text-brand-pink transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-brand-pink transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-brand-plum dark:text-brand-pink font-bold uppercase tracking-wider text-sm mb-6">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-start italic">123 Jewelry Way, Fashion District, NY</li>
              <li>Email: contact@luxejewels.com</li>
              <li>Phone: +1 234 567 890</li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-brand-plum dark:text-brand-pink font-bold uppercase tracking-wider text-sm mb-6">Join the Sparkle</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Subscribe for exclusive offers and new arrivals.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-transparent border-b border-brand-moss/50 py-2 text-sm focus:outline-none focus:border-brand-pink dark:text-white"
              />
              <button className="text-left text-brand-plum dark:text-brand-pink font-bold uppercase text-xs tracking-widest hover:text-brand-moss transition-colors pt-2">
                Subscribe →
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section: Payments & Copyright */}
        <div className="border-t border-brand-moss/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-gray-500">
          <p>© 2026 LUXEJWELS. All Rights Reserved.</p>
          
          <div className="flex space-x-6 text-gray-400 dark:text-brand-plum text-2xl">
            <FaCcVisa className="hover:text-brand-pink" />
            <FaCcMastercard className="hover:text-brand-pink" />
            <FaCcPaypal className="hover:text-brand-pink" />
            <FaCcDiscover className="hover:text-brand-pink" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;