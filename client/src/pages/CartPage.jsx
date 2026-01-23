import { useEffect, useState } from 'react';
import { getMyOrders, deleteOrder } from '../api';
import { FiPackage, FiUser, FiMail, FiClock, FiTrash2, FiLoader } from 'react-icons/fi';

const ProfilePage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  
  // Pull user data from localStorage (saved during login)
  const user = JSON.parse(localStorage.getItem('user')) || {};

  useEffect(() => {
    fetchOrders();
  }, []);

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

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;
    
    try {
      setDeletingId(orderId);
      await deleteOrder(orderId);
      // Refresh list after deletion
      setOrders(orders.filter(order => order._id !== orderId));
      alert("Order cancelled successfully.");
    } catch (err) {
      alert(err.message || "Failed to cancel order.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 min-h-screen">
      <h1 className="text-4xl font-serif text-brand-plum dark:text-white mb-8 italic">Your Profile</h1>
      
      {/* User Info Section */}
      <div className="bg-white dark:bg-white/5 rounded-3xl p-8 border border-gray-100 dark:border-white/10 shadow-sm mb-12">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-24 h-24 bg-brand-pink/20 rounded-full flex items-center justify-center text-brand-pink text-4xl font-serif">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl font-bold dark:text-white flex items-center justify-center md:justify-start gap-2 uppercase tracking-tight">
              {user.name}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 flex items-center justify-center md:justify-start gap-2">
              <FiMail className="text-brand-pink" /> {user.email}
            </p>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-serif text-brand-plum dark:text-white mb-6 flex items-center gap-2">
        <FiClock /> Order History
      </h2>

      {loading ? (
        <div className="flex justify-center py-20">
          <FiLoader className="animate-spin text-brand-pink" size={32} />
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-gray-50 dark:bg-white/5 p-16 rounded-3xl text-center border border-dashed border-gray-200 dark:border-white/10">
          <FiPackage size={48} className="mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500 italic">No exquisite pieces ordered yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-white dark:bg-white/5 rounded-2xl p-6 border border-gray-100 dark:border-white/10 transition-all hover:border-brand-pink/30 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                
                {/* Order Details */}
                <div className="space-y-1">
                  <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">Order Reference</p>
                  <p className="font-mono text-sm dark:text-white">#{order._id.substring(order._id.length - 8).toUpperCase()}</p>
                  <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>

                {/* Amount */}
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">Total Amount</p>
                  <p className="font-bold text-brand-pink text-lg">${order.totalAmount?.toFixed(2)}</p>
                </div>

                {/* Status & Action */}
                <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold mb-1">Status</p>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      order.status === 'Delivered' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-brand-pink/10 text-brand-pink'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  {/* Cancel Button - Only if status is 'Preparing' */}
                  {(order.status === 'Preparing' || order.status === 'Pending') && (
                    <button 
                      onClick={() => handleCancelOrder(order._id)}
                      disabled={deletingId === order._id}
                      className="text-gray-400 hover:text-red-500 transition-colors p-2"
                      title="Cancel Order"
                    >
                      {deletingId === order._id ? <FiLoader className="animate-spin" /> : <FiTrash2 size={20} />}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfilePage;