import { products } from '../data/Products';
import ProductCard from '../components/ProductCard';
import FeaturedBanner from '../components/home/FeaturedBanner';
import Hero from '../components/home/Hero';
import AboutSection from '../components/home/AboutSecton';
import CategorySection from '../components/home/CategorySection';


const HomePage = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <Hero/>
      <AboutSection/>
<FeaturedBanner/>
<CategorySection/>
      {/* Product Grid */}
      <section>
         <div className="flex items-center justify-center space-x-6 mb-12">
          <div className="h-[2px] w-12 bg-brand-plum/20 dark:bg-white/10"></div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-[0.2em] text-brand-plum dark:text-white uppercase">
           Featured Products
          </h2>
          <div className="h-[2px] w-12 bg-brand-plum/20 dark:bg-white/10"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;