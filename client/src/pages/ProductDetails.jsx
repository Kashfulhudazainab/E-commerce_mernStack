import { useState } from 'react'; // Added useState
import { useParams, useNavigate ,Link} from 'react-router-dom';
import { products } from '../data/Products';
import { FiStar, FiUser, FiMessageCircle, FiArrowLeft, FiSend } from 'react-icons/fi';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p._id === id);

  // --- NEW: Review State ---
  const [reviews, setReviews] = useState([
    { id: 1, user: "Sophia L.", rating: 5, comment: "The 18k gold plating is so shiny! It looks like the real thing.", date: "Oct 12, 2025" },
    { id: 2, user: "Emma R.", rating: 4, comment: "Beautiful design, but I wish the chain was a bit longer.", date: "Nov 05, 2025" }
  ]);

  const [newComment, setNewComment] = useState("");
  const [userRating, setUserRating] = useState(5);

  // --- NEW: Handle Comment Submit ---
  const handlePostComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newReviewObj = {
      id: Date.now(),
      user: "Guest User", // Later this will be the logged-in user's name
      rating: userRating,
      comment: newComment,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setReviews([newReviewObj, ...reviews]); // Add new comment to the top
    setNewComment(""); // Clear input
  };

  if (!product) return <div className="text-center py-20 dark:text-white">Jewelry not found.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-300">
      
      {/* Back Button and Product Grid (Keep your existing code here) */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-brand-plum dark:text-gray-400 hover:text-brand-pink mb-8 font-medium text-sm group">
        <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Collection
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-20">
        <div className="rounded-2xl overflow-hidden shadow-lg border border-brand-moss/10 bg-white dark:bg-white/5 h-[400px] md:h-[500px] flex items-center justify-center">
          <img src={product.image} alt={product.name} className="w-full h-full object-contain p-4" />
        </div>
        
        <div className="space-y-6">
          <p className="text-brand-moss font-bold uppercase tracking-widest text-sm">{product.category}</p>
          <h1 className="text-4xl font-serif text-brand-plum dark:text-white font-bold leading-tight">{product.name}</h1>
          <p className="text-3xl text-brand-pink font-semibold">${product.price}</p>
          <button className="w-full bg-brand-plum dark:bg-brand-pink text-white py-4 rounded-full font-bold uppercase tracking-widest active:scale-95 transition-all">
             <Link to="/cart">
           Add to Cart
          </Link>
          </button>
        </div>
      </div>

      {/* --- REVIEWS SECTION --- */}
      <div className="mt-20 border-t border-gray-100 dark:border-white/10 pt-12">
        <div className="flex items-center gap-3 mb-10">
          <FiMessageCircle size={24} className="text-brand-pink" />
          <h2 className="text-2xl font-serif text-brand-plum dark:text-white">Customer Reflections</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* LEFT: Add a Comment Form */}
          <div className="space-y-6">
             <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-2xl border border-gray-100 dark:border-white/5">
                <h3 className="text-brand-plum dark:text-white font-bold mb-4">Leave a Review</h3>
                <form onSubmit={handlePostComment} className="space-y-4">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-gray-400">Your Rating</label>
                    <div className="flex gap-2 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button 
                          key={star} 
                          type="button"
                          onClick={() => setUserRating(star)}
                          className={userRating >= star ? "text-yellow-500" : "text-gray-300"}
                        >
                          <FiStar className={userRating >= star ? "fill-current" : ""} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea 
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Share your thoughts on this piece..."
                    className="w-full bg-white dark:bg-[#1A1214] border border-gray-200 dark:border-white/10 rounded-xl p-4 text-sm focus:ring-2 focus:ring-brand-pink outline-none dark:text-white transition-all"
                    rows="4"
                  />
                  <button 
                    type="submit"
                    className="w-full bg-brand-plum dark:bg-brand-pink text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all"
                  >
                    <FiSend /> Post Reflection
                  </button>
                </form>
             </div>
          </div>

          {/* RIGHT: Individual Comments List */}
          <div className="lg:col-span-2 space-y-8">
            {reviews.map((rev) => (
              <div key={rev.id} className="border-b border-gray-50 dark:border-white/5 pb-6 animate-in fade-in duration-500">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-brand-moss/20 rounded-full flex items-center justify-center text-brand-moss uppercase text-xs font-bold">
                      {rev.user.charAt(0)}
                    </div>
                    <span className="font-bold text-brand-plum dark:text-gray-200">{rev.user}</span>
                  </div>
                  <span className="text-xs text-gray-400">{rev.date}</span>
                </div>
                <div className="flex text-yellow-500 mb-2 scale-75 origin-left">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className={i < rev.rating ? "fill-current" : "text-gray-300"} />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {rev.comment}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;