import React from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const CategorySection = () => {
  // Placeholder data - we will map this to your backend later
  const categories = [
    {
      id: 1,
      name: "Earrings",
      count: 11,
      image: "https://images.unsplash.com/photo-1535633302704-c02f4f7d53e3?q=80&w=500",
      path: "/category/earrings"
    },
    {
      id: 2,
      name: "Necklaces",
      count: 11,
      image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=500",
      path: "/category/necklaces"
    },
    {
      id: 3,
      name: "Rings",
      count: 10,
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=500",
      path: "/category/rings"
    },
    {
      id: 4,
      name: "Bracelets",
      count: 11,
      image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=500",
      path: "/category/bracelets"
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-[#1A1214] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title with decorative lines from image_8d9c7b.jpg */}
        <div className="flex items-center justify-center space-x-6 mb-12">
          <div className="h-[2px] w-12 bg-brand-plum/20 dark:bg-white/10"></div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-[0.2em] text-brand-plum dark:text-white uppercase">
            Categories
          </h2>
          <div className="h-[2px] w-12 bg-brand-plum/20 dark:bg-white/10"></div>
        </div>

        {/* Categories Wrapper */}
        <div className="relative group">
          
          {/* Slider Arrows (Hidden on mobile, visible on hover on desktop) */}
          <button className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-brand-plum shadow-xl p-3 rounded-full text-brand-plum dark:text-white opacity-0 group-hover:opacity-100 transition-opacity hidden md:block border border-gray-100 dark:border-none">
            <FiChevronLeft size={24} />
          </button>
          
          <button className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-brand-plum shadow-xl p-3 rounded-full text-brand-plum dark:text-white opacity-0 group-hover:opacity-100 transition-opacity hidden md:block border border-gray-100 dark:border-none">
            <FiChevronRight size={24} />
          </button>

          {/* Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat) => (
              <Link 
                key={cat.id} 
                to={cat.path} 
                className="group/card flex flex-col"
              >
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-gray-800 rounded-sm">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-700 ease-in-out"
                  />
                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover/card:bg-black/10 transition-colors duration-300"></div>
                </div>
                
                {/* Category Label */}
                <div className="mt-4 text-left">
                  <h3 className="text-sm font-bold tracking-widest text-brand-plum dark:text-gray-200 uppercase inline-block relative overflow-hidden">
                    {cat.name} 
                    <span className="ml-1 text-gray-400 font-light">({cat.count})</span>
                    {/* Animated Underline */}
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-pink transform translate-x-[-101%] group-hover/card:translate-x-0 transition-transform duration-300"></span>
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;