import { useEffect, useState } from 'react';
import { getMyOrders } from '../api';
import { useCart } from '../context/CartContext'; // If you have user info in a context
import { FiPackage, FiUser, FiMail, FiClock } from 'react-icons/fi';

const ProfilePage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Assuming user info is stored in localStorage after login
  const user = JSON.parse(localStorage.getItem('user')) || {};

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch (err) {
        console.error("Failed to fetch orders", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 min-h-screen transition-colors duration-300">
      <h1 className="text-4xl font-serif text-brand-plum dark:text-white mb-8 italic">Your Profile</h1>
      
      {/* User Info Card */}
      <div className="bg-white dark:bg-white/5 rounded-3xl p-8 border border-gray-100 dark:border-white/10 shadow-sm mb-10">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-24 h-24 bg-brand-pink/20 rounded-full flex items-center justify-center text-brand-pink text-4xl">
            {user.name?.charAt(0).toUpperCase() || <FiUser />}
          </div>
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl font-bold dark:text-white flex items-center justify-center md:justify-start gap-2">
              <FiUser size={18} className="text-gray-400" /> {user.name || 'Guest'}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 flex items-center justify-center md:justify-start gap-2">
              <FiMail size={18} className="text-gray-400" /> {user.email || 'No email provided'}
            </p>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-serif text-brand-plum dark:text-white mb-6">Order History</h2>

      {loading ? (
        <div className="text-center py-10 text-gray-400">Loading your history...</div>
      ) : orders.length === 0 ? (
        <div className="bg-gray-50 dark:bg-white/5 p-10 rounded-3xl text-center border border-dashed border-gray-200 dark:border-white/10">
          <FiPackage size={40} className="mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500 italic">You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-white dark:bg-white/5 rounded-2xl p-6 border border-gray-100 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-brand-plum/10 p-3 rounded-xl">
                  <FiPackage className="text-brand-plum dark:text-brand-pink" size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Order ID</p>
                  <p className="font-mono text-sm dark:text-white">{order._id.substring(0, 12)}...</p>
                </div>
              </div>

              <div className="text-center md:text-left">
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Total</p>
                <p className="font-bold text-brand-pink">${order.totalAmount.toFixed(2)}</p>
              </div>

              <div className="text-center md:text-left">
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-1">Status</p>
                <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-tighter ${
                  order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-brand-pink/10 text-brand-pink'
                }`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfilePage;