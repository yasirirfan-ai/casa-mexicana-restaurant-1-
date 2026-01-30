import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-stone-900 text-white pt-24 pb-12 border-t border-stone-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <span className="text-3xl font-bold font-display tracking-tight mb-6 block">
              CASA <span className="text-mexican-gold">MEXICANA</span>
            </span>
            <p className="text-stone-400 text-sm leading-relaxed mb-8">
              Authentic Mexican cuisine served with love in Florence, AL for over three decades. Best Margaritas in town, guaranteed!
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'yelp'].map(social => (
                <div key={social} className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-mexican-red cursor-pointer transition-colors group">
                  {/* Placeholder icons - in a real app these would be SVGs */}
                  <div className="w-5 h-5 bg-stone-500 group-hover:bg-white rounded-sm transition-colors"></div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs font-display">Primary Location</h4>
            <div className="text-stone-400 text-sm mb-6 leading-loose">
              <p>2801 Mall Dr</p>
              <p>Florence, AL 35630</p>
            </div>
            <p className="text-stone-400 text-sm mb-6">
              <span className="block text-xs uppercase tracking-widest text-stone-600 mb-1">Phone</span>
              (256) 767-2750
            </p>
            <button className="text-mexican-gold text-xs font-bold uppercase tracking-widest border-b border-mexican-gold pb-1 hover:text-white hover:border-white transition-colors">
              Get Directions
            </button>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs font-display">Hours of Service</h4>
            <div className="space-y-4 text-stone-400 text-sm">
              <div className="flex justify-between border-b border-stone-800 pb-2">
                <span>Mon - Sun</span>
                <span className="text-white font-semibold">11:00 AM - 10:00 PM</span>
              </div>
              <div className="text-xs text-mexican-green mt-4 font-bold uppercase tracking-wide">
                Open 7 days a week
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs font-display">Our Other Locations</h4>
            <ul className="text-stone-400 text-sm space-y-4">
              <li className="flex items-center group cursor-pointer">
                <div className="w-2 h-2 bg-mexican-green rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                <span className="group-hover:text-white transition-colors">Muscle Shoals</span>
              </li>
              <li className="flex items-center group cursor-pointer">
                <div className="w-2 h-2 bg-mexican-green rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                <span className="group-hover:text-white transition-colors">Sheffield</span>
              </li>
              <li className="flex items-center group cursor-pointer">
                <div className="w-2 h-2 bg-mexican-red rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                <span className="group-hover:text-white transition-colors">Tuscumbia (Coming Soon)</span>
              </li>
              <li className="flex items-center group cursor-pointer">
                <div className="w-2 h-2 bg-stone-600 rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                <span className="group-hover:text-white transition-colors">Killen</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-stone-500 uppercase tracking-[0.2em]">
          <div>&copy; 2024 Casa Mexicana Restaurant. All rights reserved.</div>
          <div className="mt-4 md:mt-0 flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
