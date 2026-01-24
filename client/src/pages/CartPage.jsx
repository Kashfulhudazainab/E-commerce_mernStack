import { useState } from 'react';
import { Link, useNavigate,useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { createOrder } from '../api';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiLoader, FiCheckCircle, FiArrowRight } from 'react-icons/fi';

// import { useAuth } from '../context/AuthContext'; // Import your auth hook

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, setCart } = useCart();
  // const { user } = useAuth(); // Get user status
  const navigate = useNavigate();
  const location = useLocation(); // To remember where they came from
  const [isloading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCheckout = async () => {
    // 1. Check if token exists (Simple way if you don't use useAuth)
    const token = localStorage.getItem('token'); 

    if (!token) {
      // 2. Redirect to login and save the cart path
      // This allows the login page to navigate back here after success
      navigate('/login', { state: { from: location.pathname } });
      return;
    }

    try {
      setIsLoading(true);
      const orderData = {
        products: cart.map(item => ({
          productId: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        totalAmount: totalPrice,
      };

      await createOrder(orderData);
      setCart([]);
      localStorage.removeItem('luxury_cart');
      setIsSuccess(true);
    } catch (error) {
      // Handle the case where the token might be expired
      if (error.response?.status === 401) {
        navigate('/login', { state: { from: location.pathname } });
      } else {
        alert(error.message || "Failed to place order.");
      }
    } finally {
      setIsLoading(false);
    }
  };


  // --- SUCCESS UI ---
  if (isSuccess) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 flex flex-col items-center text-center animate-in fade-in duration-700">
        <div className="w-24 h-24 bg-brand-moss/10 text-brand-moss rounded-full flex items-center justify-center mb-8">
          <FiCheckCircle size={60} className="animate-bounce-slow" />
        </div>
        <h1 className="text-4xl font-serif text-brand-plum dark:text-white mb-4 italic">Thank You for Your Order</h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-10">
          Your exquisite selection is being prepared for delivery. A confirmation has been sent to your vault.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            to="/profile" 
            className="bg-brand-plum text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-brand-pink transition-all flex items-center gap-2"
          >
            Track My Order <FiArrowRight />
          </Link>
          <Link 
            to="/" 
            className="border border-brand-plum dark:border-white/20 dark:text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // --- EMPTY CART UI ---
  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center px-4">
        <h1 className="text-3xl font-serif text-brand-plum dark:text-white mb-6">Your Shopping Bag</h1>
        <div className="bg-white dark:bg-white/5 p-12 rounded-3xl border border-dashed border-gray-200 dark:border-white/10">
          <FiShoppingBag className="mx-auto text-gray-300 mb-4" size={48} />
          <p className="text-gray-500 italic mb-6">Your bag is currently empty.</p>
          <Link to="/" className="bg-brand-plum text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-brand-pink transition-all">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  // --- STANDARD CART UI ---
  return (
    <div className="max-w-6xl mx-auto py-10 px-4 min-h-screen">
       {/* ... (Keep your existing Cart Table and Summary code here) ... */}
       <h1 className="text-4xl font-serif text-brand-plum dark:text-white mb-10">Your Shopping Bag</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item._id} className="flex items-center gap-6 bg-white dark:bg-white/5 p-4 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl bg-gray-100" />
              <div className="flex-1">
                <h3 className="font-bold text-brand-plum dark:text-white text-lg">{item.name}</h3>
                <p className="text-brand-pink font-semibold">${item.price}</p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center border dark:border-white/10 rounded-lg px-2 bg-gray-50 dark:bg-black/20">
                    <button onClick={() => updateQuantity(item._id, -1)} className="p-2 dark:text-white hover:text-brand-pink transition-colors"><FiMinus size={14}/></button>
                    <span className="px-4 font-bold dark:text-white min-w-[40px] text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id, 1)} className="p-2 dark:text-white hover:text-brand-pink transition-colors"><FiPlus size={14}/></button>
                  </div>
                  <button onClick={() => removeFromCart(item._id)} className="text-gray-400 hover:text-red-500 transition-colors p-2"><FiTrash2 size={18}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 dark:bg-white/5 p-8 rounded-3xl h-fit sticky top-24 border border-gray-100 dark:border-white/5">
          <h2 className=" font-bold text-brand-plum dark:text-white mb-6 uppercase tracking-wider text-sm">Order Summary</h2>
          <div className="space-y-4 border-b pb-6 dark:border-white/10">
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Subtotal</span>
              <span className="font-mono">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Shipping</span>
              <span className="text-brand-moss font-bold uppercase text-xs tracking-widest">Free</span>
            </div>
          </div>
          <div className="flex justify-between items-center pt-6 mb-8">
            <span className="text-lg font-bold dark:text-white">Total</span>
            <span className="text-2xl font-bold text-brand-pink font-mono">${totalPrice.toFixed(2)}</span>
          </div>
          
          <button 
            onClick={handleCheckout}
            disabled={isloading}
            className="w-full bg-brand-plum dark:bg-brand-pink text-white py-4 rounded-full font-bold uppercase tracking-widest shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isloading ? <><FiLoader className="animate-spin" /> Processing...</> : "Proceed to Checkout"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;