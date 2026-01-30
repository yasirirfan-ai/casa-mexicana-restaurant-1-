
import React from 'react';
import Hero from '../components/Hero';
import Menu from '../components/Menu';
import Reviews from '../components/Reviews';

const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      
      {/* Informational Banner */}
      <section className="bg-red-600 py-12 text-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-8">
          <div>
            <h3 className="text-2xl font-black mb-2 uppercase">Authentic Mexican Food!</h3>
            <p className="text-red-100 opacity-80">Serving the Shoals area with three convenient locations.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
             <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl border border-white/20">
               <span className="block font-bold">Florence</span>
               <span className="text-[10px] uppercase opacity-60">256-767-2750</span>
             </div>
             <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl border border-white/20">
               <span className="block font-bold">Muscle Shoals</span>
               <span className="text-[10px] uppercase opacity-60">256-383-3290</span>
             </div>
             <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl border border-white/20">
               <span className="block font-bold">Sheffield</span>
               <span className="text-[10px] uppercase opacity-60">256-381-8315</span>
             </div>
          </div>
        </div>
      </section>

      <Menu />

      {/* Special Feature: Margaritas */}
      <section className="py-24 relative overflow-hidden bg-stone-900">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-20 hidden lg:block">
           <img src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=1000" alt="Margarita" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-xl">
             <span className="text-yellow-400 font-bold uppercase tracking-widest text-xs block mb-4">Legendary Drinks</span>
             <h2 className="text-4xl md:text-5xl font-black text-white mb-6">BEST MARGARITAS IN TOWN</h2>
             <p className="text-stone-400 text-lg mb-10 leading-relaxed">
               Locals know us for our secret-recipe margaritas. Perfectly balanced, refreshingly cold, and available in multiple flavors to complement your spicy meal.
             </p>
             <button className="bg-yellow-400 text-stone-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition-all flex items-center group">
               Explore Bar Menu
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
               </svg>
             </button>
          </div>
        </div>
      </section>

      <Reviews />

      {/* Map/Directions Sneak Peek */}
      <section className="h-[400px] w-full bg-stone-200 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white p-8 rounded-2xl shadow-2xl z-10 text-center max-w-sm mx-4">
             <h3 className="font-bold text-xl mb-2 text-stone-900">VISIT US IN FLORENCE</h3>
             <p className="text-stone-600 text-sm mb-6">Located in the Parkway Shopping Ctr, 2801 Mall Dr, Florence, AL 35630</p>
             <a 
               href="https://www.google.com/maps/dir/?api=1&destination=2801+Mall+Dr+Florence+AL+35630" 
               target="_blank" 
               rel="noopener noreferrer"
               className="bg-red-600 text-white px-8 py-3 rounded-full inline-block font-bold hover:bg-red-700 shadow-lg"
             >
               Open in Maps
             </a>
          </div>
          <div className="absolute inset-0 grayscale opacity-40">
             <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000" alt="Map Placeholder" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
