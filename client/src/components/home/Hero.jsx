import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#F9F5F6] dark:bg-[#150d0f] transition-colors duration-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center min-h-[500px] md:min-h-[600px]">
        
        {/* Left Content: Text & CTA */}
        <div className="w-full md:w-1/2 px-6 py-12 md:px-12 z-10 space-y-6">
          <div className="space-y-2">
            <span className="text-brand-pink dark:text-brand-mint font-medium tracking-[0.2em] uppercase text-sm">
              New Collection 2026
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-brand-plum dark:text-white leading-tight">
              Sale <span className="text-brand-pink italic">50%</span> Off
            </h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-md leading-relaxed">
              Experience the allure of handcrafted artificial jewelry. From timeless necklaces to elegant rings, find your sparkle today.
            </p>
          </div>
          
          <div className="pt-4">
            <Link 
              to="/category/all" 
              className="inline-block border-b-2 border-brand-plum dark:border-brand-pink pb-1 text-brand-plum dark:text-brand-pink font-serif text-xl hover:text-brand-moss hover:border-brand-moss transition-all italic"
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* Right Content: The Visual (Image + Shape) */}
        <div className="w-full md:w-1/2 relative h-[400px] md:h-[600px]">
          {/* Decorative Pink Shape */}
          <div className="absolute inset-0 bg-brand-pink/20 dark:bg-brand-plum/10 clip-path-hero hidden md:block"></div>
          
          {/* Main Image */}
          <img 
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000" 
            alt="Jewelry Collection" 
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>

      {/* Background Floral Overlay (Optional aesthetic touch) */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none grayscale dark:invert">
        <div className="absolute top-10 left-10 w-64 h-64 border-8 border-brand-pink rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;