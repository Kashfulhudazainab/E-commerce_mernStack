import { Link } from 'react-router-dom';
import { FiGrid, FiShoppingBag, FiPackage, FiUsers, FiMessageCircle, FiX } from 'react-icons/fi';

const AdminSidebar = ({ closeSidebar }) => {
  return (
    // Remove "hidden md:block" and ensure it takes full height
    <div className="w-64 bg-brand-plum text-white h-full p-6 relative">
      
      {/* Mobile Close Button */}
      <button 
        onClick={closeSidebar}
        className="lg:hidden absolute top-6 right-4 text-white p-2"
      >
        <FiX size={24} />
      </button>

      <h2 className="text-xl font-serif italic mb-10 border-b border-white/10 pb-4">
        Boutique Admin
      </h2>

      <nav className="space-y-6">
        <Link to="/admin" onClick={closeSidebar} className="flex items-center gap-3 hover:text-brand-pink transition-colors">
          <FiGrid /> Dashboard
        </Link>
        <Link to="/admin/products" onClick={closeSidebar} className="flex items-center gap-3 hover:text-brand-pink transition-colors">
          <FiPackage /> Products
        </Link>
        <Link to="/admin/orders" onClick={closeSidebar} className="flex items-center gap-3 hover:text-brand-pink transition-colors">
          <FiShoppingBag /> Orders
        </Link>
        <Link to="/admin/users" onClick={closeSidebar} className="flex items-center gap-3 hover:text-brand-pink transition-colors">
          <FiUsers /> Customers
        </Link>
        <Link to="/admin/comments" onClick={closeSidebar} className="flex items-center gap-3 hover:text-brand-pink transition-colors">
          <FiMessageCircle /> Comments
        </Link>
        <Link to="/" className="flex items-center gap-3 pt-10 hover:text-brand-pink transition-colors opacity-70">
          <FiGrid /> Back to website
        </Link>
      </nav>
    </div>
  );
};

export default AdminSidebar;