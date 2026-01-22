import { useState } from 'react';
import { FiEye, FiTruck, FiCheckCircle, FiXCircle } from 'react-icons/fi';

const ManageOrders = () => {
  // Initial dummy data for orders
  const [orders] = useState([
    { id: "#ORD-7701", customer: "Sophia L.", date: "Jan 21, 2026", total: 249.00, status: "Processing", items: 2 },
    { id: "#ORD-7698", customer: "Emma R.", date: "Jan 20, 2026", total: 89.00, status: "Shipped", items: 1 },
    { id: "#ORD-7695", customer: "Liam W.", date: "Jan 18, 2026", total: 520.00, status: "Delivered", items: 3 },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Processing": return "text-amber-500 bg-amber-500/10";
      case "Shipped": return "text-blue-500 bg-blue-500/10";
      case "Delivered": return "text-green-500 bg-green-500/10";
      default: return "text-gray-500 bg-gray-500/10";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-serif text-brand-plum dark:text-white">Order Fulfillment</h2>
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
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                <td className="px-8 py-5 font-mono text-xs font-bold text-brand-plum dark:text-gray-300">{order.id}</td>
                <td className="px-8 py-5 font-bold dark:text-white">{order.customer}</td>
                <td className="px-8 py-5 text-gray-500 text-sm">{order.date}</td>
                <td className="px-8 py-5 font-bold text-brand-pink">${order.total.toFixed(2)}</td>
                <td className="px-8 py-5">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex justify-end gap-2">
                    <button title="View Details" className="p-2 text-gray-400 hover:text-brand-plum dark:hover:text-white transition-colors">
                      <FiEye size={18} />
                    </button>
                    <button title="Mark as Shipped" className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                      <FiTruck size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageOrders;