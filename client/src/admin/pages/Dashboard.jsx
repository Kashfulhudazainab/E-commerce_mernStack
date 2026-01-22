import { FiDollarSign, FiShoppingBag, FiUsers, FiStar } from 'react-icons/fi';

const Dashboard = () => {
  const stats = [
    { id: 1, label: "Total Revenue", value: "$12,840", icon: <FiDollarSign />, color: "bg-green-500" },
    { id: 2, label: "Orders", value: "142", icon: <FiShoppingBag />, color: "bg-blue-500" },
    { id: 3, label: "Customers", value: "89", icon: <FiUsers />, color: "bg-purple-500" },
    { id: 4, label: "Avg. Rating", value: "4.9", icon: <FiStar />, color: "bg-yellow-500" },
  ];

  return (
    <div className="space-y-10">
      {/* 1. Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.id} className="bg-white dark:bg-white/5 p-6 rounded-3xl border border-gray-100 dark:border-white/10 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-2xl text-white shadow-lg shadow-current/20`}>
                {stat.icon}
              </div>
              <span className="text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-full">+12%</span>
            </div>
            <h3 className="text-gray-400 text-xs uppercase tracking-widest font-bold">{stat.label}</h3>
            <p className="text-2xl font-serif font-bold text-brand-plum dark:text-white mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* 2. Visual Placeholder for Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-white/5 p-8 rounded-[2rem] border border-gray-100 dark:border-white/10 h-80 flex items-center justify-center italic text-gray-400">
          [ Revenue Trends Chart Placeholder ]
        </div>
        <div className="bg-white dark:bg-white/5 p-8 rounded-[2rem] border border-gray-100 dark:border-white/10 h-80 flex items-center justify-center italic text-gray-400">
          [ Category Distribution Placeholder ]
        </div>
      </div>
    </div>
  );
};

export default Dashboard;