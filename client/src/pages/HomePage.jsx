
import ProductCard from '../components/ProductCard';
import FeaturedBanner from '../components/home/FeaturedBanner';
import Hero from '../components/home/Hero';
import AboutSection from '../components/home/AboutSecton';
import CategorySection from '../components/home/CategorySection';
import { useState, useEffect } from 'react';
import { getFeaturedProducts } from '../api'; // Adjust path to your api/index.js
import { FiLoader } from 'react-icons/fi';


const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const loadFeatured = async () => {
    try {
      const data = await getFeaturedProducts();
      
      // Sanitizer: Ensures no duplicate IDs enter the state
      const uniqueData = Array.from(new Map(data.map(item => [item._id, item])).values());
      setFeatured(uniqueData);
      
    } catch (error) {
      console.error("Failed to fetch featured products", error);
    } finally {
      setLoading(false);
    }
  };

  loadFeatured();
}, []);

  if (loading) return <div className="flex justify-center p-10"><FiLoader className="animate-spin" size={30} /></div>;

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <Hero/>
      <AboutSection/>
<FeaturedBanner/>
<CategorySection/>
      {/* Product Grid */}
     <section className="py-12">
      <div className="flex items-center justify-center space-x-6 mb-12">
        <div className="h-[2px] w-12 bg-brand-plum/20 dark:bg-white/10"></div>
        <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-[0.2em] text-brand-plum dark:text-black uppercase">
          Featured Products
        </h2>
        <div className="h-[2px] w-12 bg-brand-plum/20 dark:bg-white/10"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {featured.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      {featured.length === 0 && !loading && (
        <p className="text-center text-gray-500 mt-8">No masterpieces found.</p>
      )}
    </section>
    </div>
  );
};

export default HomePage;