import React from 'react';
import { FiAward, FiFeather, FiShield, FiHeart } from 'react-icons/fi';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const AboutPage = () => {
  return (
    <div className="bg-white dark:bg-[#0F0F0F] text-brand-plum dark:text-gray-200 transition-colors duration-300">
      
      {/* 1. HERO SECTION: The Cinematic Intro */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&q=80&w=1600" 
            alt="Jewelry Workshop" 
            className="w-full h-full object-cover opacity-60 dark:opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white dark:to-[#0F0F0F]" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <span className="uppercase tracking-[0.3em] text-sm mb-4 block text-brand-pink font-bold">Since 2024</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-6 italic">Defining Elegance for the Modern Age</h1>
          <p className="text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
            LuxeJewels was born from a singular vision: to create jewelry that doesn't just sparkle, but tells a story of heritage and soul.
          </p>
        </div>
      </section>

      {/* 2. THE PHILOSOPHY: Content & Image Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-serif leading-tight">Beyond the Brilliance</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              We believe that true luxury is found in the details—the curve of a gold band, the clarity of a hand-selected stone, and the whisper of history in a vintage-inspired setting. 
            </p>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              Our journey started in a small atelier with a focus on bespoke commissions. Today, while we have grown, every piece is still touched by master artisans who treat metal and stone like poetry.
            </p>
            <div className="flex gap-10 pt-4">
              <div>
                <p className="text-3xl font-serif text-brand-pink">18k</p>
                <p className="text-xs uppercase tracking-widest opacity-60">Solid Gold</p>
              </div>
              <div>
                <p className="text-3xl font-serif text-brand-pink">GIA</p>
                <p className="text-xs uppercase tracking-widest opacity-60">Certified Diamonds</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&q=80&w=800" 
              className="rounded-2xl shadow-2xl z-10 relative" 
              alt="Crafting Jewelry"
            />
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-pink/10 rounded-full -z-0 blur-3xl" />
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES: Icons & Short Text */}
      <section className="bg-brand-plum text-white py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          <div className="flex flex-col items-center space-y-4">
            <FiAward size={40} className="text-brand-pink" />
            <h3 className="font-serif text-xl">Uncompromising Quality</h3>
            <p className="text-sm opacity-70">We only use the top 1% of ethically sourced gemstones globally.</p>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <FiFeather size={40} className="text-brand-pink" />
            <h3 className="font-serif text-xl">Artisanal Design</h3>
            <p className="text-sm opacity-70">Each design begins as a hand-drawn sketch in our studio.</p>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <FiShield size={40} className="text-brand-pink" />
            <h3 className="font-serif text-xl">Lifetime Care</h3>
            <p className="text-sm opacity-70">Free professional cleaning and inspection for every purchase.</p>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <FiHeart size={40} className="text-brand-pink" />
            <h3 className="font-serif text-xl">Ethical Legacy</h3>
            <p className="text-sm opacity-70">Committed to conflict-free sourcing and carbon-neutral shipping.</p>
          </div>
        </div>
      </section>

      {/* 4. THE PROCESS: Wide Image & Narrative */}
      <section className="py-24 bg-gray-50 dark:bg-white/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif mb-12">How It’s Made</h2>
          <div className="space-y-16">
            <div className="flex flex-col md:flex-row gap-8 items-center text-left">
              <span className="text-6xl font-serif text-brand-pink opacity-30">01</span>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm mb-2">Sourcing the Extraordinary</h4>
                <p className="text-gray-500">Our gemologists travel the world to find stones with exceptional character and fire.</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-8 items-center text-left">
              <span className="text-6xl font-serif text-brand-pink opacity-30">02</span>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm mb-2">The Hand of the Master</h4>
                <p className="text-gray-500">Using a blend of 3D precision and hand-carving, our artisans bring the sketch to life.</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-8 items-center text-left">
              <span className="text-6xl font-serif text-brand-pink opacity-30">03</span>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm mb-2">The Final Polish</h4>
                <p className="text-gray-500">Every piece undergoes a 12-point inspection before it is nestled into our signature vault box.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA: Direct to Shop */}
      <section className="py-24 text-center">
        <h2 className="text-3xl font-serif mb-8">Ready to find your masterpiece?</h2>
        <Link        
        to="/category/all" 
          className="inline-block bg-brand-plum dark:bg-brand-pink text-white px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-transform"
        >
          Explore the Collection
        </Link>
      </section>

    </div>
  );
};

export default AboutPage;