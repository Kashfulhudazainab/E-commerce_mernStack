const AboutSection = () => {
  return (
    <section className="py-20 bg-white dark:bg-[#1A1214] transition-colors duration-500">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        
        {/* Left: Decorative Image or Brand Icon */}
        <div className="w-full md:w-1/3 flex justify-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-brand-moss/20 rounded-full"></div>
            <img 
              src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=400" 
              alt="Craftsmanship" 
              className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-full shadow-lg relative z-10"
            />
          </div>
        </div>

        {/* Right: Brand Story */}
        <div className="w-full md:w-2/3 text-center md:text-left space-y-4">
          <h2 className="text-sm uppercase tracking-[0.3em] text-brand-moss font-bold">
            Our Philosophy
          </h2>
          <h3 className="text-3xl md:text-4xl font-serif text-brand-plum dark:text-brand-pink italic">
            Artistry in Every Detail
          </h3>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
            At LuxeJewels, we believe that elegance shouldn't be exclusive. Our collection of artificial jewelry is handcrafted with the same precision as fine gems, designed to empower your everyday moments with timeless sparkle.
          </p>
          <div className="pt-4">
             <div className="h-[1px] w-20 bg-brand-pink inline-block mr-4 align-middle"></div>
             <span className="font-serif italic text-brand-plum dark:text-brand-pink text-xl">The Luxe Team</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;