import { useState, useEffect } from 'react';
import { FiTrash2, FiLoader, FiMessageSquare, FiCalendar, FiUser, FiPackage, FiAlertTriangle } from 'react-icons/fi';
import { getAllCommentsAdmin, updateCommentStatus, deleteComment } from '../../api';

const ManageComments = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [commentToDelete, setCommentToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const data = await getAllCommentsAdmin();
      setComments(data);
    } catch (err) {
      console.error("Failed to load reflections:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateCommentStatus(id, newStatus);
      setComments(comments.map(c => c._id === id ? { ...c, status: newStatus } : c));
    } catch (err) {
      alert("Failed to update status: " + err.message);
    }
  };

  const openDeleteModal = (comment) => {
    setCommentToDelete(comment);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!commentToDelete) return;
    try {
      setIsDeleting(true);
      await deleteComment(commentToDelete._id);
      setComments(prev => prev.filter(c => c._id !== commentToDelete._id));
      setIsDeleteModalOpen(false);
    } catch (err) {
      alert("Delete failed: " + err.message);
    } finally {
      setIsDeleting(false);
      setCommentToDelete(null);
    }
  };

  if (loading) return (
    <div className="flex justify-center py-20"><FiLoader className="animate-spin text-brand-pink" size={30} /></div>
  );

  return (
    <div className="space-y-6 px-2 sm:px-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-serif text-brand-plum dark:text-white flex items-center gap-2">
            <FiMessageSquare className="text-brand-pink" /> Review Moderation
          </h2>
          <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">{comments.length} Total Reflections</p>
        </div>
      </div>

      {/* MOBILE LAYOUT: Card View */}
      <div className="grid grid-cols-1 gap-4 lg:hidden">
        {comments.map((item) => (
          <div key={item._id} className="bg-white dark:bg-white/5 rounded-xl border border-gray-100 dark:border-white/10 p-5 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-pink/10 flex items-center justify-center text-brand-pink shrink-0">
                  <FiUser size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-brand-plum dark:text-white text-sm">{item.userName || "Guest"}</h3>
                  <div className="flex items-center gap-1.5 text-brand-pink">
                    <FiPackage size={12} />
                    <span className="text-[11px] font-bold uppercase tracking-tight truncate max-w-[150px]">
                      {item.product?.name || "Deleted Product"}
                    </span>
                  </div>
                </div>
              </div>
              <button onClick={() => openDeleteModal(item)} className="text-gray-300 hover:text-red-500 p-1 transition-colors">
                <FiTrash2 size={20} />
              </button>
            </div>
            
            <div className="bg-gray-50 dark:bg-white/5 rounded-lg p-3 mb-4">
              <div className="flex text-yellow-500 mb-2 text-[10px]">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < item.rating ? "fill-current" : "opacity-20"}>★</span>
                ))}
              </div>
              <p className="text-sm italic text-gray-600 dark:text-gray-300">"{item.content}"</p>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-[10px] text-gray-400 flex items-center gap-1">
                <FiCalendar size={12}/> {new Date(item.createdAt).toLocaleDateString()}
              </span>
              <select 
                value={item.status}
                onChange={(e) => handleStatusChange(item._id, e.target.value)}
                className={`text-[10px] uppercase font-bold py-1.5 px-4 rounded-full border-0 outline-none
                  ${item.status === 'approved' ? 'bg-green-100 text-green-700' : 
                    item.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}
              >
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP LAYOUT: Table View with Product Column */}
      <div className="hidden lg:block bg-white dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/10 overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 dark:bg-white/5 text-[10px] uppercase tracking-[0.2em] text-gray-400 border-b border-gray-100 dark:border-white/10">
            <tr>
              <th className="px-6 py-5">Customer</th>
              <th className="px-6 py-5">Product</th>
              <th className="px-6 py-5">Reflection</th>
              <th className="px-6 py-5">Status</th>
              <th className="px-6 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {comments.map((item) => (
              <tr key={item._id} className="text-sm dark:text-gray-300 hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-6">
                   <span className="font-bold text-brand-plum dark:text-white">{item.userName || "Guest"}</span>
                   <p className="text-[10px] text-gray-400">{new Date(item.createdAt).toLocaleDateString()}</p>
                </td>
                <td className="px-6 py-6">
                  <div className="flex items-center gap-2 text-brand-pink font-medium">
                    <FiPackage size={14} className="shrink-0" />
                    <span className="truncate max-w-[140px]" title={item.product?.name}>
                      {item.product?.name || "Deleted Product"}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-6 max-w-xs">
                  <div className="flex text-yellow-500 mb-1 text-[10px]">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < item.rating ? "fill-current" : "opacity-20"}>★</span>
                    ))}
                  </div>
                  <p className="italic text-gray-500 dark:text-gray-400 truncate">"{item.content}"</p>
                </td>
                <td className="px-6 py-6">
                  <select 
                    value={item.status}
                    onChange={(e) => handleStatusChange(item._id, e.target.value)}
                    className={`text-[10px] uppercase font-bold py-1 px-3 rounded-full border-0 cursor-pointer outline-none
                      ${item.status === 'approved' ? 'bg-green-100 text-green-700' : 
                        item.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
                <td className="px-6 py-6 text-right">
                  <button onClick={() => openDeleteModal(item)} className="text-gray-300 hover:text-red-500 transition-all">
                    <FiTrash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- SINGLE GLOBAL DELETE MODAL --- */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-brand-plum/60 backdrop-blur-sm" onClick={() => !isDeleting && setIsDeleteModalOpen(false)}></div>
          <div className="bg-white dark:bg-[#1A1214] p-8 rounded-3xl w-full max-w-sm text-center shadow-2xl relative z-10 border border-white/10">
            <div className="w-16 h-16 bg-red-50 dark:bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiAlertTriangle className="text-red-500" size={32}/>
            </div>
            <h3 className="text-xl font-serif text-brand-plum dark:text-white">Delete Reflection?</h3>
            <div className="mt-3 mb-6 space-y-2">
              <p className="text-gray-500 text-sm">Remove this review for:</p>
              <div className="bg-gray-50 dark:bg-white/5 p-3 rounded-xl">
                <p className="text-brand-pink font-bold text-xs uppercase tracking-widest">{commentToDelete?.product?.name}</p>
                <p className="text-gray-400 text-[10px] mt-1">By {commentToDelete?.userName}</p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <button 
                onClick={confirmDelete} 
                disabled={isDeleting}
                className="w-full py-4 bg-red-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition-all disabled:opacity-50"
              >
                {isDeleting ? <FiLoader className="animate-spin" /> : "Delete Permanently"}
              </button>
              <button onClick={() => setIsDeleteModalOpen(false)} className="w-full py-4 bg-gray-100 dark:bg-white/5 dark:text-white rounded-2xl font-medium">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {comments.length === 0 && !loading && (
        <div className="py-20 text-center text-gray-400 italic">No reflections found.</div>
      )}
    </div>
  );
};

export default ManageComments;