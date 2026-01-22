
import React from 'react';

const Hero: React.FC = () => {
  const scrollToMenu = () => {
    document.getElementById('menu-start')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative rounded-[3rem] overflow-hidden bg-[#cc0000] text-white p-8 sm:p-12 md:p-16 shadow-2xl min-h-[480px] md:h-[550px] flex items-center">
      {/* Decorative Background Icons */}
      <div className="absolute inset-0 pointer-events-none opacity-10 flex justify-end items-start overflow-hidden">
        <i className="fa-solid fa-utensils text-[40rem] -mr-32 -mt-20 rotate-12"></i>
      </div>
      
      <div className="relative z-10 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/10 backdrop-blur-md text-xs font-bold mb-8 border border-white/20">
          <span className="text-pink-400">📍</span> Mbeya's Premier Dining & Bakery
        </div>
        
        <h2 className="text-5xl sm:text-7xl font-serif font-bold mb-6 leading-[1.05] tracking-tight">
          Exquisite Flavors<br />
          Zion Excellence.
        </h2>
        
        <p className="text-base sm:text-lg text-white/90 mb-10 leading-relaxed max-w-lg">
          Savor the taste of Zion. From our signature restaurant dishes to our heavenly baked treats, we bring the best of Mbeya to your table.
        </p>
        
        <div className="flex flex-wrap gap-4">
          <button 
            className="px-10 py-4 bg-white text-[#cc0000] rounded-2xl font-bold shadow-xl hover:scale-105 transition-all active:scale-95 flex items-center gap-3"
            onClick={scrollToMenu}
          >
            Order Now <i className="fa-solid fa-arrow-right"></i>
          </button>
          <button 
            className="px-10 py-4 bg-transparent border-2 border-white/40 hover:border-white text-white rounded-2xl font-bold transition-all"
            onClick={scrollToMenu}
          >
            Explore Menu
          </button>
        </div>
      </div>

      {/* Cake Image Container - Adjusted to match screenshot */}
      <div className="hidden lg:block absolute bottom-0 right-0 w-[45%] h-[85%] translate-x-10 translate-y-10 group">
        <div className="relative w-full h-full p-10 animate-float">
          <div className="absolute inset-0 bg-black/10 blur-3xl rounded-full scale-90 translate-y-10"></div>
          <div className="relative z-10 w-full h-full rounded-[4rem] overflow-hidden border-8 border-white/10 shadow-2xl bg-[#eee]">
            <img 
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop" 
              alt="Zion Specialty Chocolate Cake" 
              className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-1000"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=800&auto=format&fit=crop';
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
