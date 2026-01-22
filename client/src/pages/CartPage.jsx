import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <h1 className="text-3xl font-serif text-brand-plum mb-6">Your Shopping Bag</h1>
        <div className="bg-white dark:bg-[#2D1F22] p-12 rounded-3xl border border-dashed border-gray-200 dark:border-white/10">
          <p className="text-gray-500 italic mb-6">Your bag is currently empty.</p>
          <Link to="/" className="bg-brand-plum text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-brand-pink transition-all">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-4xl font-serif text-brand-plum dark:text-white mb-10">Your Shopping Bag</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* List of Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item._id} className="flex items-center gap-6 bg-white dark:bg-white/5 p-4 rounded-2xl border border-gray-100 dark:border-white/5">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
              <div className="flex-1">
                <h3 className="font-bold text-brand-plum dark:text-white">{item.name}</h3>
                <p className="text-brand-pink font-semibold">${item.price}</p>
                
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center border dark:border-white/10 rounded-lg px-2">
                    <button onClick={() => updateQuantity(item._id, -1)} className="p-1 dark:text-white"><FiMinus size={14}/></button>
                    <span className="px-4 font-bold dark:text-white">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id, 1)} className="p-1 dark:text-white"><FiPlus size={14}/></button>
                  </div>
                  <button onClick={() => removeFromCart(item._id)} className="text-gray-400 hover:text-red-500 transition-colors">
                    <FiTrash2 size={18}/>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 dark:bg-white/5 p-8 rounded-3xl h-fit sticky top-24">
          <h2 className="text-xl font-bold text-brand-plum dark:text-white mb-6">Order Summary</h2>
          <div className="space-y-4 border-b pb-6 dark:border-white/10">
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Shipping</span>
              <span className="text-brand-moss font-bold uppercase text-xs">Free</span>
            </div>
          </div>
          <div className="flex justify-between items-center pt-6 mb-8">
            <span className="text-lg font-bold dark:text-white">Total</span>
            <span className="text-2xl font-bold text-brand-pink">${totalPrice.toFixed(2)}</span>
          </div>
          <button className="w-full bg-brand-plum dark:bg-brand-pink text-white py-4 rounded-full font-bold uppercase tracking-widest shadow-xl active:scale-95 transition-all">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;