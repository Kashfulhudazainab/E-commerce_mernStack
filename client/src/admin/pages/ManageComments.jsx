import { useState } from 'react';
import { FiMessageSquare, FiTrash2, FiCheckCircle } from 'react-icons/fi';

const ManageComments = () => {
  // Initial dummy data - this will eventually fetch from your backend
  const [comments, setComments] = useState([
    { id: 1, user: "Sophia L.", product: "18k Gold Petal Necklace", comment: "Absolutely stunning!", date: "Jan 20, 2026", status: "pending" },
    { id: 2, user: "Emma R.", product: "Rose Quartz Ring", comment: "The sizing was slightly off.", date: "Jan 21, 2026", status: "approved" }
  ]);

  const deleteComment = (id) => {
    setComments(comments.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-serif text-brand-plum dark:text-white">Review Moderation</h2>
      </div>

      <div className="bg-white dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/10 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 dark:bg-white/5 text-[10px] uppercase tracking-widest text-gray-400">
            <tr>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Comment</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {comments.map((item) => (
              <tr key={item.id} className="text-sm dark:text-gray-300">
                <td className="px-6 py-4 font-bold">{item.user}</td>
                <td className="px-6 py-4 text-brand-moss">{item.product}</td>
                <td className="px-6 py-4 italic">"{item.comment}"</td>
                <td className="px-6 py-4 text-xs">{item.date}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-3">
                    <button className="text-green-500 hover:bg-green-50 p-2 rounded-lg transition-colors">
                      <FiCheckCircle size={18} />
                    </button>
                    <button 
                      onClick={() => deleteComment(item.id)}
                      className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                    >
                      <FiTrash2 size={18} />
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

export default ManageComments;