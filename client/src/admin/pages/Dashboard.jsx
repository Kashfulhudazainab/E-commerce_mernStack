import { useState, useEffect } from 'react';
import { 
  FiDollarSign, FiShoppingBag, FiUsers, FiStar, 
  FiAlertCircle, FiArrowRight, FiPlus, FiActivity, FiClock, FiLoader 
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { getProducts, getAllOrdersAdmin } from '../../api'; // Ensure paths match your project

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [prodData, orderData] = await Promise.all([
          getProducts(),
          getAllOrdersAdmin()
        ]);
        setProducts(prodData);
        setOrders(orderData);
      } catch (err) {
        console.error("Dashboard sync error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  // Real-time Math Logic
  const totalRevenue = orders.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);
  const lowStockItems = products.filter(p => p.stock <= 5);
  
  const stats = [
    { id: 1, label: "Total Revenue", value: `$${totalRevenue.toLocaleString()}`, icon: <FiDollarSign />, color: "bg-emerald-500" },
    { id: 2, label: "Orders", value: orders.length, icon: <FiShoppingBag />, color: "bg-blue-500" },
    { id: 3, label: "Live Products", value: products.length, icon: <FiActivity />, color: "bg-violet-500" },
    { id: 4, label: "Low Stock Items", value: lowStockItems.length, icon: <FiAlertCircle />, color: "bg-amber-500" },
  ];

  if (loading) return (
    <div className="h-96 flex flex-col items-center justify-center text-brand-plum dark:text-white">
      <FiLoader className="animate-spin mb-4" size={40} />
      <p className="italic font-serif">Opening the Vault...</p>
    </div>
  );

  return (
    <div className="space-y-8 pb-10">
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-brand-plum dark:text-white italic">Executive Overview</h1>
          <p className="text-gray-500 text-sm mt-1">Real-time data from your luxury boutique.</p>
        </div>
        <Link to="/admin/products" className="flex items-center gap-2 px-6 py-3 bg-brand-pink text-white rounded-2xl text-xs font-bold shadow-lg shadow-brand-pink/20 hover:scale-105 transition-transform">
          <FiPlus /> Add New Product
        </Link>
      </div>

      {/* --- STATS GRID --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.id} className="bg-white dark:bg-white/5 p-6 rounded-[2rem] border border-gray-100 dark:border-white/10 shadow-sm relative overflow-hidden group">
            <div className="relative z-10">
              <div className={`${stat.color} w-12 h-12 rounded-2xl text-white flex items-center justify-center mb-4 shadow-lg shadow-current/20`}>
                {stat.icon}
              </div>
              <h3 className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">{stat.label}</h3>
              <p className="text-2xl font-serif font-bold text-brand-plum dark:text-white mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* --- OPERATIONAL CENTER --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Inventory Management Section */}
        <div className="lg:col-span-2 bg-white dark:bg-white/5 p-8 rounded-[2.5rem] border border-gray-100 dark:border-white/10 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-serif text-brand-plum dark:text-white">Critical Inventory</h3>
            <span className="text-xs bg-red-500/10 text-red-500 px-3 py-1 rounded-full font-bold">Requires Action</span>
          </div>
          
          <div className="space-y-4">
            {lowStockItems.length > 0 ? lowStockItems.slice(0, 4).map((product) => (
              <div key={product._id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/5">
                <div className="flex items-center gap-4">
                  <img src={product.image} alt="" className="w-12 h-12 object-cover rounded-xl" />
                  <div>
                    <p className="font-bold text-sm dark:text-white">{product.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{product.category}</p>
                  </div>
                </div>
                <div className="text-right">
                   <p className={`text-xs font-bold uppercase ${product.stock === 0 ? 'text-red-500' : 'text-amber-500'}`}>
                    {product.stock === 0 ? 'Sold Out' : `${product.stock} Remaining`}
                   </p>
                </div>
              </div>
            )) : (
              <p className="text-gray-400 italic text-center py-10">Inventory levels are healthy.</p>
            )}
          </div>
        </div>

        {/* Recent Orders Stream */}
        <div className="bg-white dark:bg-white/5 p-8 rounded-[2.5rem] border border-gray-100 dark:border-white/10 shadow-sm">
          <h3 className="text-xl font-serif text-brand-plum dark:text-white mb-8">Recent Orders</h3>
          <div className="space-y-6">
            {orders.slice(0, 5).map((order) => (
              <div key={order._id} className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-brand-pink" />
                <div className="flex-grow">
                  <p className="text-sm font-bold dark:text-white">{order.user?.name || 'Customer'}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-tighter">
                    {new Date(order.createdAt).toLocaleDateString()} • ${order.totalAmount.toFixed(2)}
                  </p>
                </div>
                <div className="text-[10px] font-black text-brand-pink bg-brand-pink/10 px-2 py-1 rounded-md uppercase">
                  {order.status}
                </div>
              </div>
            ))}
          </div>
          <Link to="/admin/orders" className="mt-8 block text-center text-xs font-bold text-gray-400 hover:text-brand-pink transition-colors">
            View Order Books
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;