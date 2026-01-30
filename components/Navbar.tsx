import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-2' : 'bg-transparent py-6'
      }`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div
          onClick={() => scrollTo('hero')}
          className="cursor-pointer group"
        >
          <span className={`text-2xl md:text-3xl font-bold font-display tracking-tight transition-colors ${isScrolled ? 'text-mexican-red' : 'text-white'
            }`}>
            CASA <span className={isScrolled ? 'text-mexican-green' : 'text-mexican-gold'}>MEXICANA</span>
          </span>
        </div>

        <div className="hidden md:flex space-x-8 items-center">
          {['Menu', 'Reviews', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className={`font-semibold uppercase text-xs tracking-widest transition-colors hover:underline decoration-2 underline-offset-4 ${isScrolled ? 'text-gray-800 hover:text-mexican-red' : 'text-white hover:text-mexican-gold'
                }`}
            >
              {item}
            </button>
          ))}
          <button className="bg-mexican-red text-white px-6 py-2 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-red-700 transition-all shadow-lg transform hover:-translate-y-0.5">
            Order Online
          </button>
        </div>

        <div className="md:hidden">
          <button className={`p-2 transition-colors ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
