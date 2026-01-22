import { useState } from 'react';
import { FiUpload, FiPlusCircle } from 'react-icons/fi';

const ProductForm = () => {
  const [formData, setFormData] = useState({ name: '', price: '', category: 'Necklaces', image: '' });

  return (
    <div className="bg-white dark:bg-white/5 p-8 rounded-[2rem] border border-gray-100 dark:border-white/10 max-w-2xl">
      <h2 className="text-xl font-serif font-bold text-brand-plum dark:text-white mb-6">Add New Exquisite Piece</h2>
      <form className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Jewelry Name</label>
            <input type="text" className="w-full bg-gray-50 dark:bg-[#1A1214] border-0 rounded-xl p-3 text-sm dark:text-white focus:ring-2 focus:ring-brand-pink" placeholder="e.g. Petal Necklace" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Price ($)</label>
            <input type="number" className="w-full bg-gray-50 dark:bg-[#1A1214] border-0 rounded-xl p-3 text-sm dark:text-white focus:ring-2 focus:ring-brand-pink" placeholder="129" />
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Category</label>
          <select className="w-full bg-gray-50 dark:bg-[#1A1214] border-0 rounded-xl p-3 text-sm dark:text-white">
            <option>Necklaces</option><option>Rings</option><option>Earrings</option><option>Bracelets</option>
          </select>
        </div>

        <div className="border-2 border-dashed border-gray-100 dark:border-white/10 rounded-2xl p-8 text-center hover:border-brand-pink/50 transition-colors cursor-pointer group">
          <FiUpload className="mx-auto text-gray-300 group-hover:text-brand-pink mb-2" size={24} />
          <p className="text-xs text-gray-400">Click to upload product image</p>
        </div>

        <button type="submit" className="w-full bg-brand-plum dark:bg-brand-pink text-white py-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg">
          <FiPlusCircle /> List Product
        </button>
      </form>
    </div>
  );
};

export default ProductForm;