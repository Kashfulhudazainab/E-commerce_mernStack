import { useState, useEffect } from 'react';
import { FiEdit, FiTrash2, FiPlus, FiLoader, FiAlertTriangle, FiX } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { getProducts, removeProduct, addProduct, updateProduct } from '../../api';

const ManageProducts = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ 
    name: '', price: '', category: 'Earrings', image: '', description: '', stock: 10 
  });

  useEffect(() => { fetchInventory(); }, []);

  const fetchInventory = async () => {
    try {
      const data = await getProducts();
      setItems(data);
    } catch (err) { toast.error("Database connection failed"); }
    finally { setLoading(false); }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    const payload = { ...formData, price: Number(formData.price), stock: Number(formData.stock) };
    const load = toast.loading("Adding piece...");
    try {
      const resp = await addProduct(payload);
      setItems([resp, ...items]);
      toast.success(`${formData.name} is live!`, { id: load });
      setIsAddModalOpen(false);
      setFormData({ name: '', price: '', category: 'Earrings', image: '', description: '', stock: 10 });
    } catch (err) { toast.error(err.message || "Could not add", { id: load }); }
  };

  const handleDelete = async () => {
    const load = toast.loading("Removing...");
    try {
      await removeProduct(productToDelete._id);
      setItems(items.filter(i => i._id !== productToDelete._id));
      toast.success("Removed", { id: load });
      setIsDeleteModalOpen(false);
    } catch (err) { toast.error("Delete failed", { id: load }); }
  };

  const openEditModal = (p) => {
    setEditingId(p._id);
    setFormData({
      name: p.name,
      price: p.price,
      category: p.category,
      image: p.image,
      description: p.description,
      stock: p.stock
    });
    setIsEditModalOpen(true);
  };

  // HANDLE UPDATE
  const handleUpdate = async (e) => {
    e.preventDefault();
    const payload = { ...formData, price: Number(formData.price), stock: Number(formData.stock) };
    const load = toast.loading("Updating piece...");
    
    try {
      const updatedItem = await updateProduct(editingId, payload);
      // Update UI state by replacing the old item with the updated one
      setItems(items.map(item => item._id === editingId ? updatedItem : item));
      
      toast.success("Masterpiece updated!", { id: load });
      setIsEditModalOpen(false);
      setEditingId(null);
      setFormData({ name: '', price: '', category: 'Earrings', image: '', description: '', stock: 10 });
    } catch (err) {
      toast.error(err.message || "Update failed", { id: load });
    }
  };

  if (loading) return <div className="p-20 flex justify-center text-brand-pink animate-spin"><FiLoader size={40}/></div>;

  return (
    <div className="space-y-6">
      {/* HEADER: Stack on mobile, side-by-side on tablet+ */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-serif text-brand-plum dark:text-white">Jewelry Inventory</h2>
          <p className="text-xs md:text-sm text-gray-400">{items.length} Masterpieces Listed</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)} 
          className="w-full sm:w-auto bg-brand-plum dark:bg-brand-pink text-white px-6 py-3 rounded-full flex items-center justify-center gap-2 font-bold shadow-lg transition-transform active:scale-95"
        >
          <FiPlus/> <span className="text-sm">Add New Piece</span>
        </button>
      </div>

      {/* TABLE CONTAINER: Horizontal scroll on small tablets, Card view on mobile */}
      <div className="bg-white dark:bg-white/5 rounded-2xl md:rounded-[2rem] overflow-hidden border border-gray-100 dark:border-white/10 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50 dark:bg-white/5 text-[10px] uppercase font-bold tracking-widest text-gray-400">
              <tr>
                <th className="px-4 md:px-8 py-5">Product</th>
                <th className="hidden lg:table-cell px-8 py-5">Category</th>
                <th className="hidden sm:table-cell px-8 py-5">Stock</th>
                <th className="px-4 md:px-8 py-5">Price</th>
                <th className="px-4 md:px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
              {items.map(p => (
                <tr key={p._id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                  <td className="px-4 md:px-8 py-4">
                    <div className="flex items-center gap-3 md:gap-4">
                      <img src={p.image} className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl object-cover" alt=""/>
                      <div className="min-w-0">
                        <p className="font-bold text-brand-plum dark:text-gray-200 text-sm md:text-base truncate">{p.name}</p>
                        <p className="lg:hidden text-[10px] text-brand-pink font-bold uppercase">{p.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden lg:table-cell px-8 py-5 text-[10px] font-bold text-brand-pink uppercase">{p.category}</td>
                  <td className="hidden sm:table-cell px-8 py-5 text-xs font-bold text-gray-600 dark:text-gray-400">{p.stock} units</td>
                  <td className="px-4 md:px-8 py-5 font-bold text-sm md:text-base">${p.price}</td>
                  <td className="px-4 md:px-8 py-5 text-right flex justify-end gap-2">
        <button 
          onClick={() => openEditModal(p)} 
          className="p-2 text-gray-400 hover:text-brand-plum transition-colors"
        >
          <FiEdit size={18}/>
        </button>
        <button 
          onClick={() => { setProductToDelete(p); setIsDeleteModalOpen(true); }} 
          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
        >
          <FiTrash2 size={18}/>
        </button>
      </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD MODAL: Responsive width and spacing */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm bg-brand-plum/40">
          <div className="bg-white dark:bg-[#1A1214] p-6 md:p-8 rounded-3xl w-full max-w-xl shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl md:text-2xl font-serif font-bold dark:text-white">Add New Jewelry</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-brand-plum"><FiX size={24}/></button>
            </div>

            <form onSubmit={handleAdd} className="space-y-4 md:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                <input required className="admin-input" placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                <input required type="number" className="admin-input" placeholder="Price" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                <select className="admin-input" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                  <option>Earrings</option>
                  <option>Necklaces</option>
                  <option>Rings</option>
                  <option>Bracelets</option>
                </select>
                <input required type="number" className="admin-input" placeholder="Stock" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} />
              </div>

              <input required className="admin-input" placeholder="Image URL" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} />
              <textarea className="admin-input h-24 md:h-32 resize-none" placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />

              <button type="submit" className="w-full py-4 bg-brand-pink text-white rounded-2xl font-bold text-base md:text-lg shadow-lg hover:brightness-110 transition-all">
                Publish Masterpiece
              </button>
            </form>
          </div>
        </div>
      )}

      {isEditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm bg-brand-plum/40">
          <div className="bg-white dark:bg-[#1A1214] p-6 md:p-8 rounded-3xl w-full max-w-xl shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl md:text-2xl font-serif font-bold dark:text-white">Edit Piece</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-gray-400"><FiX size={24}/></button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4 md:space-y-5">
              {/* Reuse your existing input fields from the Add Modal */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                <input required className="admin-input" placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                <input required type="number" className="admin-input" placeholder="Price" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
              </div>
              
              {/* ... Other inputs: Category, Stock, Image, Description ... */}

              <button type="submit" className="w-full py-4 bg-brand-plum text-white rounded-2xl font-bold text-base md:text-lg shadow-lg">
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}

      {/* DELETE MODAL: Mobile sized */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-sm bg-brand-plum/40">
          <div className="bg-white dark:bg-[#1A1214] p-8 rounded-3xl w-full max-w-xs text-center shadow-2xl">
            <FiAlertTriangle className="text-red-500 mx-auto mb-4" size={48}/>
            <h3 className="text-lg font-bold dark:text-white">Delete Item?</h3>
            <p className="text-gray-500 text-sm mb-6 mt-2">Remove <span className="font-bold text-gray-700 dark:text-gray-300">{productToDelete?.name}</span> permanently?</p>
            <div className="flex flex-col gap-2">
              <button onClick={handleDelete} className="w-full py-3 bg-red-500 text-white rounded-xl font-bold order-1">Delete</button>
              <button onClick={() => setIsDeleteModalOpen(false)} className="w-full py-3 bg-gray-100 dark:bg-white/5 dark:text-white rounded-xl font-medium order-2">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageProducts;