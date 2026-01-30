import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="./images/hero-bg.png"
          alt="Interior of Casa Mexicana"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 font-display tracking-wide drop-shadow-md">
          Casa <span className="text-mexican-gold">Mexicana</span>
        </h1>
        <p className="text-xl md:text-2xl mb-10 text-gray-200 font-light max-w-2xl mx-auto">
          Authentic flavors, warm atmosphere, and an unforgettable dining experience in the heart of the city.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a href="#menu" className="px-8 py-4 bg-mexican-red hover:bg-red-700 text-white font-semibold rounded-full transition-all transform hover:scale-105 shadow-lg tracking-wide uppercase text-sm">
            View Menu
          </a>
          <a href="#reservations" className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-semibold rounded-full transition-all tracking-wide uppercase text-sm">
            Book a Table
          </a>
        </div>
      </div>

      {/* Scroll Indicator (SVG replacement for Lucide) */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/80">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
