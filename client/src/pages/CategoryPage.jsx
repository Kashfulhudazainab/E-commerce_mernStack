import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/Products';
import ProductCard from '../components/ProductCard';
import { FiSliders, FiArrowRight } from 'react-icons/fi';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [maxPrice, setMaxPrice] = useState(1000);

  // --- DATA FOR SECTIONS ---
  const meta = {
    necklaces: { title: "Necklaces", desc: "Elegant pendants and artisanal chains.", detail: "Designed to be layered or worn as a single statement." },
    earrings: { title: "Earrings", desc: "From classic studs to dramatic drops.", detail: "Lightweight luxury for all-day comfort." },
    bracelets: { title: "Bracelets", desc: "Cuffs and bangles that shine with every move.", detail: "18k gold polished finishes for a lasting glow." },
    rings: { title: "Rings", desc: "Royal bands and sparkling statement rings.", detail: "Hand-set stones with adjustable sizing." }
  };

  const currentMeta = meta[categoryName.toLowerCase()] || { title: categoryName, desc: "Explore our collection." };

  // --- FILTER LOGIC ---
  const filteredProducts = useMemo(() => {
    let result = products.filter(
      (p) => p.category.toLowerCase() === categoryName.toLowerCase()
    );
    result = result.filter((p) => p.price <= maxPrice);

    if (sortBy === 'low-to-high') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'high-to-low') result.sort((a, b) => b.price - a.price);

    return result;
  }, [categoryName, sortBy, maxPrice]);

  return (
    <div className="bg-white dark:bg-[#1A1214] min-h-screen pb-20 transition-colors">
      
      {/* SECTION 1: TOP HEADER (Hero) */}
      <header className="py-20 border-b border-gray-100 dark:border-white/5 text-center bg-gray-50/50 dark:bg-white/[0.02]">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-brand-moss font-bold tracking-[0.4em] uppercase text-[10px] mb-4">
            Boutique Collection
          </p>
          <h1 className="text-5xl md:text-6xl font-serif text-brand-plum dark:text-white mb-6 italic capitalize">
            {currentMeta.title}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto leading-relaxed italic">
            "{currentMeta.desc} {currentMeta.detail}"
          </p>
        </div>
      </header>

      {/* SECTION 2: MIDDLE (Toolbar + Filter + Grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center border-b dark:border-white/10 pb-6 gap-4">
          <div className="flex gap-4 items-center">
             <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 bg-brand-plum dark:bg-brand-pink text-white px-5 py-2.5 rounded-full text-sm font-bold transition-transform active:scale-95"
             >
              <FiSliders /> {isFilterOpen ? "Close Filters" : "Filter & Sort"}
             </button>
             <span className="text-gray-400 text-sm font-medium">{filteredProducts.length} Pieces Found</span>
          </div>

          <select 
            className="border-none rounded-lg p-2 text-sm bg-transparent dark:text-white font-bold outline-none cursor-pointer"
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Sort: Newest</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>

        {/* Expandable Filter Panel */}
        {isFilterOpen && (
          <div className="bg-gray-50 dark:bg-white/5 p-8 rounded-3xl mt-6 grid grid-cols-1 md:grid-cols-2 gap-10 border border-gray-100 dark:border-white/5">
            <div>
              <h4 className="font-bold text-brand-plum dark:text-brand-pink mb-4 uppercase text-[10px] tracking-widest">Price Limit: ${maxPrice}</h4>
              <input 
                type="range" min="0" max="2000" value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-pink"
              />
              <div className="flex justify-between text-[10px] mt-3 dark:text-gray-500 font-bold">
                <span>$0</span>
                <span>$2000</span>
              </div>
            </div>
          </div>
        )}

        {/* The Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-16 mt-12">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 3: BOTTOM (Style Guide & Story) */}
      <section className="max-w-6xl mx-auto px-4 mt-24">
        <div className="bg-brand-plum/5 dark:bg-brand-pink/5 rounded-[3rem] p-10 md:p-16 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h3 className="text-3xl font-serif text-brand-plum dark:text-white">The Art of Styling {currentMeta.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-loose">
              Our {currentMeta.title.toLowerCase()} are more than accessories; they are a celebration of artisanal craftsmanship. We recommend pairing your choice with minimalist outfits to allow the 18k gold plating and hand-set zircons to take center stage. 
            </p>
            <div className="flex flex-wrap gap-4">
               {["18k Gold Polished", "Nickel Free", "Anti-Tarnish", "Gift Ready"].map(tag => (
                 <span key={tag} className="px-4 py-1.5 border border-brand-pink/30 rounded-full text-[10px] font-bold text-brand-pink uppercase tracking-widest">
                   {tag}
                 </span>
               ))}
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-square rounded-3xl overflow-hidden shadow-2xl">
             <img 
               src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600" 
               alt="Lifestyle" 
               className="w-full h-full object-cover"
             />
          </div>
        </div>
      </section>

    </div>
  );
};

export default CategoryPage;