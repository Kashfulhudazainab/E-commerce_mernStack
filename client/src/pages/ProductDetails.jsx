import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // 1. Import Cart Context
import { 
  getProductById, 
  getRelatedProducts, 
  getCommentsByProduct, 
  postComment 
} from '../api'; 
import { 
  FiStar, 
  FiMessageCircle, 
  FiArrowLeft, 
  FiSend, 
  FiLoader,
  FiShoppingBag,
  FiPlus,
  FiMinus,
  FiCheck
} from 'react-icons/fi';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // --- Cart Context ---
  const { addToCart } = useCart(); // 2. Access addToCart function

  // --- UI & Data States ---
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- Form & Action States ---
  const [newComment, setNewComment] = useState("");
  const [userRating, setUserRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [quantity, setQuantity] = useState(1); // New State
  const [isAdded, setIsAdded] = useState(false); // New State for button feedback

  // 1. Fetch Product and Reviews on Load
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        setError(null);
        const [productData, commentData] = await Promise.all([
          getProductById(id),
          getCommentsByProduct(id)
        ]);
        setProduct(productData);
        setReviews(commentData);
      } catch (err) {
        setError("This exquisite piece could not be retrieved.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, [id]);

  // 2. Fetch Related Products
  useEffect(() => {
    if (product) {
      const fetchRelated = async () => {
        try {
          const data = await getRelatedProducts(product.category, product._id);
          setRelatedProducts(data);
        } catch (err) {
          console.error("Failed to load related products", err);
        }
      };
      fetchRelated();
    }
  }, [product]);

  // 3. Handle Add to Cart
  const handleAddToCart = () => {
    if (!product || product.stock <= 0) return;
    
    addToCart(product, quantity); // 3. Call context function
    
    // UI Feedback logic
    setIsAdded(true);
   setTimeout(() => {
    navigate('/cart'); // Ensure navigate is imported from 'react-router-dom'
  }, 800)
  };

  // 4. Handle Review Submission
  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      setSubmitting(true);
      const reviewData = { product: id, rating: userRating, content: newComment };
      const savedComment = await postComment(reviewData);
      setReviews(prev => [savedComment, ...prev]);
      setNewComment("");
      setUserRating(5);
    } catch (err) {
      alert(err.message || "An error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-40 bg-white dark:bg-[#0F0A0B] min-h-screen">
      <FiLoader className="animate-spin text-brand-pink" size={40} />
      <p className="mt-4 text-gray-500 dark:text-gray-400 font-serif italic">Unveiling your selection...</p>
    </div>
  );

  if (error || !product) return (
    <div className="text-center py-40 bg-white dark:bg-[#0F0A0B] dark:text-white font-serif min-h-screen">
      <p className="text-2xl mb-4">{error || "Jewelry not found."}</p>
      <Link to="/" className="text-brand-pink underline">Return to Collection</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-[#0F0A0B] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-brand-plum dark:text-gray-400 hover:text-brand-pink dark:hover:text-brand-pink mb-8 font-medium text-sm group transition-colors"
        >
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Collection
        </button>

        {/* Product Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-20">
          
          {/* Hero Image */}
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-[#1A1214] h-[400px] md:h-[600px] flex items-center justify-center p-8 group relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-in-out"
            />
          </div>

          {/* Product Specs */}
          <div className="space-y-8">
            <div>
              <p className="text-brand-pink font-bold uppercase tracking-[0.3em] text-xs mb-2">{product.category}</p>
              <h1 className="text-4xl md:text-5xl font-serif text-brand-plum dark:text-white font-bold leading-tight italic">{product.name}</h1>
            </div>

            <p className="text-3xl text-brand-plum dark:text-brand-pink font-light tracking-tight">${product.price}</p>

            <div className="py-6 border-y border-gray-100 dark:border-white/10">
              <h4 className="text-xs uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3 font-bold">The Craftsmanship</h4>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-light text-lg">
                {product.description || "Indulge in the timeless elegance of this handcrafted piece, designed to capture the essence of sophistication."}
              </p>
            </div>

            {/* --- CART ACTIONS --- */}
            <div className="space-y-6">
              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Quantity</span>
                <div className="flex items-center border border-gray-100 dark:border-white/10 rounded-sm">
                  <button 
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="p-3 hover:text-brand-pink transition-colors dark:text-gray-400"
                  >
                    <FiMinus size={14} />
                  </button>
                  <span className="w-12 text-center font-serif dark:text-white">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                    className="p-3 hover:text-brand-pink transition-colors dark:text-gray-400"
                  >
                    <FiPlus size={14} />
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button 
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className={`w-full py-5 rounded-sm font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all shadow-xl active:scale-[0.98]
                  ${isAdded 
                    ? 'bg-green-600 text-white' 
                    : 'bg-brand-plum dark:bg-brand-pink text-white hover:bg-opacity-90 shadow-brand-plum/10'
                  } disabled:bg-gray-300 disabled:cursor-not-allowed`}
              >
                {isAdded ? (
                  <><FiCheck size={20} /> Added to Collection</>
                ) : (
                  <><FiShoppingBag /> {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}</>
                )}
              </button>
              
              <p className="text-[10px] text-center text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                Complimentary insured shipping on all orders
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className={`h-2 w-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`}></span>
              <span className="text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {product.stock > 0 ? `${product.stock} unique pieces remaining` : "Awaiting restock"}
              </span>
            </div>
          </div>
        </div>

        {/* --- REVIEWS SECTION --- */}
        <div className="mt-32 border-t border-gray-100 dark:border-white/10 pt-16">
          <div className="flex flex-col items-center text-center mb-16">
            <FiMessageCircle size={32} className="text-brand-pink mb-4" />
            <h2 className="text-3xl font-serif text-brand-plum dark:text-white italic">Customer Reflections</h2>
            <div className="h-px w-20 bg-brand-pink mt-4 opacity-50"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Review Form */}
            <div className="lg:sticky lg:top-10 h-fit">
              <div className="bg-gray-50 dark:bg-[#1A1214] p-8 rounded-sm border border-gray-100 dark:border-white/5 shadow-sm">
                <h3 className="text-brand-plum dark:text-white font-serif text-xl mb-6 italic">Share your experience</h3>
                <form onSubmit={handlePostComment} className="space-y-6">
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 block mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button key={star} type="button" onClick={() => setUserRating(star)} className="transition-transform hover:scale-125">
                          <FiStar size={20} className={userRating >= star ? "text-yellow-500 fill-current" : "text-gray-300 dark:text-gray-700"} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Describe the light, the weight, the feel..."
                    className="w-full bg-white dark:bg-[#0F0A0B] border border-gray-200 dark:border-white/10 rounded-sm p-4 text-sm focus:border-brand-pink outline-none dark:text-gray-200 transition-all"
                    rows="5"
                    required
                  />
                  <button 
                    disabled={submitting}
                    type="submit" 
                    className="w-full bg-brand-plum dark:bg-white dark:text-brand-plum py-4 rounded-sm font-bold uppercase tracking-widest flex items-center justify-center gap-3 text-white disabled:opacity-50"
                  >
                    {submitting ? "Posting..." : <><FiSend /> Post Reflection</>}
                  </button>
                </form>
              </div>
            </div>

            {/* Review List */}
            <div className="lg:col-span-2 space-y-12">
              {reviews.length > 0 ? reviews.map((rev) => (
                <div key={rev._id} className="group border-b border-gray-50 dark:border-white/5 pb-10 last:border-0">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-brand-plum/5 dark:bg-brand-pink/10 rounded-full flex items-center justify-center text-brand-plum dark:text-brand-pink text-sm font-bold">
                        {rev.userName ? rev.userName.charAt(0) : "G"}
                      </div>
                      <div>
                        <span className="block font-bold text-brand-plum dark:text-gray-100 text-lg leading-none">{rev.userName || "Guest User"}</span>
                        <span className="text-[10px] text-gray-400 mt-1 block uppercase">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex text-yellow-500 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} size={14} className={i < rev.rating ? "fill-current" : "text-gray-200 dark:text-gray-800"} />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-base italic pl-14">"{rev.content}"</p>
                </div>
              )) : (
                <div className="text-center py-10 italic text-gray-500">No reflections yet.</div>
              )}
            </div>
          </div>
        </div>

        {/* --- RELATED PRODUCTS SECTION --- */}
        <div className="mt-32 pb-20">
          <div className="flex items-center justify-between mb-10 border-b border-gray-100 dark:border-white/5 pb-4">
            <h2 className="text-2xl font-serif text-brand-plum dark:text-white uppercase italic">You May Also Admire</h2>
            <Link to={`/category/${product.category}`} className="text-brand-pink text-sm font-bold">View Collection &rarr;</Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {relatedProducts.map((item) => (
              <Link
                key={item._id}
                to={`/product/${item._id}`}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group"
              >
                <div className="aspect-[3/4] overflow-hidden bg-gray-50 dark:bg-[#1A1214] rounded-sm mb-4 border border-gray-100 shadow-sm">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <h3 className="text-xs font-bold text-brand-plum dark:text-gray-200 uppercase mb-1 group-hover:text-brand-pink transition-colors">{item.name}</h3>
                <p className="text-brand-pink font-light italic">${item.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;