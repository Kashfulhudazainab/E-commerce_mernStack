import { useState, useEffect } from 'react';
import { FiEye, FiTruck, FiCheckCircle, FiLoader, FiRefreshCw } from 'react-icons/fi';
import { getAllOrdersAdmin, updateOrderStatus } from '../../api'; // Adjust path as needed

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await getAllOrdersAdmin();
      setOrders(data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      setUpdatingId(id);
      await updateOrderStatus(id, newStatus);
      // Update local state to reflect change immediately
      setOrders(prev => prev.map(order => 
        order._id === id ? { ...order, status: newStatus } : order
      ));
    } catch (err) {
      alert("Failed to update status: " + err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Preparing": return "text-amber-500 bg-amber-500/10";
      case "Shipped": return "text-blue-500 bg-blue-500/10";
      case "Delivered": return "text-green-500 bg-green-500/10";
      default: return "text-gray-500 bg-gray-500/10";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-serif text-brand-plum dark:text-white">Order Fulfillment</h2>
        <button 
          onClick={fetchOrders} 
          className="p-2 text-brand-pink hover:rotate-180 transition-transform duration-500"
        >
          <FiRefreshCw size={20} />
        </button>
      </div>

      <div className="bg-white dark:bg-white/5 rounded-[2rem] border border-gray-100 dark:border-white/10 overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 dark:bg-white/5 text-[10px] uppercase tracking-widest text-gray-400 font-bold">
            <tr>
              <th className="px-8 py-5">Order ID</th>
              <th className="px-8 py-5">Customer</th>
              <th className="px-8 py-5">Date</th>
              <th className="px-8 py-5">Total</th>
              <th className="px-8 py-5">Status</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {loading ? (
              <tr>
                <td colSpan="6" className="py-20 text-center text-gray-400 italic">
                  <FiLoader className="animate-spin mx-auto mb-2" size={24}/>
                  Loading vault orders...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-20 text-center text-gray-400 italic">No orders found.</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                  <td className="px-8 py-5 font-mono text-[10px] font-bold text-brand-plum dark:text-gray-400">
                    #{order._id.substring(order._id.length - 6).toUpperCase()}
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="font-bold dark:text-white text-sm">{order.user?.name || 'Guest'}</span>
                      <span className="text-[10px] text-gray-400">{order.user?.email}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-gray-500 text-xs">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-5 font-bold text-brand-pink">${order.totalAmount.toFixed(2)}</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-2">
                      {updatingId === order._id ? (
                         <FiLoader className="animate-spin text-brand-pink m-2" />
                      ) : (
                        <>
                          <button 
                            onClick={() => handleUpdateStatus(order._id, "Shipped")}
                            title="Mark as Shipped" 
                            className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                          >
                            <FiTruck size={18} />
                          </button>
                          <button 
                            onClick={() => handleUpdateStatus(order._id, "Delivered")}
                            title="Mark as Delivered" 
                            className="p-2 text-gray-400 hover:text-green-500 transition-colors"
                          >
                            <FiCheckCircle size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageOrders;