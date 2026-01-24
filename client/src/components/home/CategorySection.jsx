import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCategoryPreviews } from '../../api';

const CategorySection = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Inside your useEffect, modify the setCategories call:
const fetchPreviews = async () => {
  try {
    const data = await getCategoryPreviews();
    
    // 1. Remove any potential duplicates from the API response
    const uniqueCategories = Array.from(
      new Map(data.map(item => [item._id.toLowerCase(), item])).values()
    );

    // 2. Only take the first 4
    setCategories(uniqueCategories.slice(0, 4));
    
  } catch (err) {
    console.error("Failed to load category previews", err);
  } finally {
    setLoading(false);
  }
};
    fetchPreviews();
  }, []);

  if (loading) return <div className="py-20 text-center">Loading Gallery...</div>;

  return (
    <section className="py-16 bg-white dark:bg-[#1A1214]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-center space-x-6 mb-12">
          <div className="h-[2px] w-12 bg-brand-plum/20 dark:bg-white/10"></div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-[0.2em] text-brand-plum dark:text-white uppercase">
            Shop By Category
          </h2>
          <div className="h-[2px] w-12 bg-brand-plum/20 dark:bg-white/10"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat) => (
            <Link 
              key={cat._id} 
              to={`/category/${cat._id}`} 
              className="group/card flex flex-col"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-gray-800 rounded-sm">
                <img 
                  src={cat.productImage} 
                  alt={cat._id} 
                  className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-700"
                />
              </div>
              
              <div className="mt-4 text-left">
                <h3 className="text-sm font-bold tracking-widest text-brand-plum dark:text-gray-200 uppercase inline-block relative overflow-hidden">
                  {cat._id} 
                  <span className="ml-1 text-gray-400 font-light">({cat.totalCount})</span>
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-pink transform translate-x-[-101%] group-hover/card:translate-x-0 transition-transform duration-300"></span>
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;