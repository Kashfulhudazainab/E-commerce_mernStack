import { useState, useEffect } from 'react';
import { FiMail, FiShield, FiUserX, FiLoader, FiAlertTriangle } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { getAllUsers, deleteUser } from '../../api';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await getAllUsers();
      setUsers(data);
    } catch (err) {
      setError("Could not load database.");
    } finally {
      setLoading(false);
    }
  };

  // 1. Open Modal Handler
  const confirmDelete = (user) => {
    setUserToDelete(user);
    setIsModalOpen(true);
  };

  // 2. Actual Delete Logic
  const handlePermanentDelete = async () => {
    const loadingToast = toast.loading(`Removing ${userToDelete.name}...`);
    try {
      await deleteUser(userToDelete._id);
      setUsers(users.filter(u => u._id !== userToDelete._id));
      toast.success("User permanently removed.", { id: loadingToast });
      setIsModalOpen(false);
    } catch (err) {
      console.log(err)
    }
  };

  if (loading) return (
    <div className="flex justify-center p-20 text-brand-pink animate-spin">
      <FiLoader size={40} />
    </div>
  );

  return (
    <div className="space-y-6 relative">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-serif text-brand-plum dark:text-white">Customer Database</h2>
        <p className="text-sm text-gray-400">{users.length} Registered Users</p>
      </div>

      {/* Table Headers */}
      <div className="hidden md:flex px-6 py-2 text-[10px] uppercase font-bold tracking-widest text-gray-400">
        <div className="flex-1">Customer Details</div>
        <div className="w-32 text-center">Role</div>
        <div className="w-32 text-center">Status</div>
        <div className="w-32 text-center">Joined</div>
        <div className="w-24 text-right">Actions</div>
      </div>

      {/* User List */}
      <div className="grid grid-cols-1 gap-3">
        {users.map((user) => (
          <div key={user._id} className="bg-white dark:bg-white/5 p-5 rounded-2xl border border-gray-100 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1 w-full">
              <div className="w-10 h-10 bg-brand-plum/10 text-brand-plum dark:text-brand-pink rounded-full flex items-center justify-center font-bold uppercase">
                {user.name.charAt(0)}
              </div>
              <div className="truncate">
                <h3 className="font-bold text-brand-plum dark:text-gray-200 text-sm">{user.name}</h3>
                <p className="text-xs text-gray-400 flex items-center gap-1"><FiMail size={12}/> {user.email}</p>
              </div>
            </div>

            {/* Role & Status (same as before) */}
            <div className="w-full md:w-32 text-center">
               <span className={`text-xs font-bold px-3 py-1 rounded-full ${user.email === import.meta.env.VITE_ADMIN_EMAIL ? 'bg-brand-pink/10 text-brand-pink' : 'bg-brand-moss/10 text-brand-moss'}`}>
                 {user.email === import.meta.env.VITE_ADMIN_EMAIL ? 'Admin' : 'Customer'}
              </span>
            </div>

            <div className="w-full md:w-32 text-center">
              <span className="text-xs font-bold text-green-500 flex items-center justify-center gap-1">Active</span>
            </div>

            <div className="w-full md:w-32 text-center text-xs text-gray-400">
              {new Date(user.createdAt).toLocaleDateString()}
            </div>

            {/* Actions */}
            <div className="flex gap-2 w-full md:w-24 justify-end">
              
              
              {/* DELETE BUTTON */}
              <button 
                onClick={() => confirmDelete(user)}
                disabled={user.email === import.meta.env.VITE_ADMIN_EMAIL}
                className={`p-2 rounded-xl transition-all ${
                  user.email === import.meta.env.VITE_ADMIN_EMAIL 
                  ? 'opacity-20 cursor-not-allowed' 
                  : 'bg-gray-50 dark:bg-white/5 text-gray-400 hover:text-red-500'
                }`}
              >
                <FiUserX size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- CUSTOM MODAL UI --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-brand-plum/60 backdrop-blur-md transition-opacity" onClick={() => setIsModalOpen(false)} />
          
          <div className="relative bg-white dark:bg-[#2D1F22] w-full max-w-sm p-8 rounded-[2.5rem] shadow-2xl border border-brand-pink/20 scale-up-center">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-full flex items-center justify-center mb-6">
                <FiAlertTriangle size={40} />
              </div>
              
              <h3 className="text-2xl font-serif font-bold text-brand-plum dark:text-white mb-2">Delete Account?</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
                Are you sure you want to remove <span className="font-bold text-brand-plum dark:text-brand-pink">{userToDelete?.name}</span>? This cannot be undone.
              </p>
              
              <div className="flex gap-3 w-full">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 rounded-2xl bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 font-bold hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={handlePermanentDelete}
                  className="flex-1 py-4 rounded-2xl bg-red-500 text-white font-bold hover:bg-red-600 shadow-lg shadow-red-500/30 transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserList;