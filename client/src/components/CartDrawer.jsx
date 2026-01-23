import { useCart } from '../context/CartContext';
import { FiX, FiTrash2, FiPlus, FiMinus, FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const CartDrawer = () => {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQty, cartTotal } = useCart();

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] transition-opacity duration-500 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-[#0F0A0B] z-[101] shadow-2xl transition-transform duration-500 ease-in-out transform ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          
          {/* Header */}
          <div className="p-6 border-b border-gray-100 dark:border-white/5 flex justify-between items-center">
            <h2 className="text-xl font-serif dark:text-white italic flex items-center gap-2">
              <FiShoppingBag className="text-brand-pink" /> Your Selection
            </h2>
            <button onClick={() => setIsCartOpen(false)} className="p-2 hover:rotate-90 transition-transform dark:text-white">
              <FiX size={24} />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 italic">
                <p>Your treasure chest is empty.</p>
                <button onClick={() => setIsCartOpen(false)} className="mt-4 text-brand-pink text-xs uppercase tracking-widest font-bold">Start Exploring</button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item._id} className="flex gap-4 group">
                  <div className="w-20 h-24 bg-gray-50 dark:bg-white/5 rounded overflow-hidden shrink-0 border border-gray-100 dark:border-white/5">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h4 className="text-sm font-bold text-brand-plum dark:text-gray-100 uppercase tracking-tight">{item.name}</h4>
                      <button onClick={() => removeFromCart(item._id)} className="text-gray-300 hover:text-red-500 transition-colors">
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                    <p className="text-brand-pink text-xs mt-1 font-light italic">${item.price}</p>
                    
                    <div className="flex items-center mt-3 border border-gray-100 dark:border-white/10 w-fit rounded">
                      <button onClick={() => updateQty(item._id, item.qty - 1)} className="p-1 px-2 dark:text-gray-400"><FiMinus size={12} /></button>
                      <span className="px-3 text-xs dark:text-white">{item.qty}</span>
                      <button onClick={() => updateQty(item._id, item.qty + 1)} className="p-1 px-2 dark:text-gray-400"><FiPlus size={12} /></button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
              <div className="flex justify-between mb-6">
                <span className="text-xs uppercase tracking-[0.2em] text-gray-500">Subtotal</span>
                <span className="text-xl font-serif text-brand-plum dark:text-brand-pink">${cartTotal.toFixed(2)}</span>
              </div>
              <Link 
                to="/checkout" 
                onClick={() => setIsCartOpen(false)}
                className="w-full bg-brand-plum dark:bg-brand-pink text-white py-4 rounded-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-90 transition-all"
              >
                Proceed to Checkout
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;