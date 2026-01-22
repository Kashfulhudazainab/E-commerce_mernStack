const FeaturedBanner = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col md:flex-row items-center gap-12">
      <div className="w-full md:w-1/2 overflow-hidden rounded-2xl">
        <img 
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0AwX-44wFYkxGpxBT-HZRBoC4WV9SUfyYGg&s" 
          alt="Jewelry Detail" 
          className="hover:scale-105 transition-transform duration-700 w-full"
        />
      </div>
      
      <div className="w-full md:w-1/2 space-y-6">
        <h2 className="text-4xl md:text-5xl font-serif text-brand-plum dark:text-brand-pink uppercase tracking-tighter">
          Jewelry 2026 <span className="font-light italic text-brand-pink dark:text-brand-mint">For You</span>
        </h2>
        <div className="flex items-center gap-4">
          <span className="font-bold tracking-widest text-xs uppercase text-brand-plum dark:text-gray-400">Locations</span>
          <div className="h-[2px] w-10 bg-brand-plum dark:bg-brand-pink"></div>
        </div>
        <p className="text-gray-500 dark:text-gray-300 italic leading-loose text-lg">
          Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus tellus. Phasellus viverra nulla ut metus varius laoreet. Etiam ultricies Quisque rutrum.
        </p>
      </div>
    </div>
  );
};

export default FeaturedBanner