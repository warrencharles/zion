
import React, { useState, forwardRef } from 'react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

const Navbar = forwardRef<HTMLButtonElement, NavbarProps>(({ cartCount, onCartClick }, ref) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 glass shadow-sm px-4 h-20 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 rounded-full overflow-hidden flex items-center justify-center bg-white shadow-sm ring-2 ring-[#cc0000] relative">
          {!hasError ? (
            <img 
              src="assets/logo.png" 
              alt="Zion Logo" 
              className={`w-full h-full object-contain transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setIsLoaded(true)}
              onError={() => setHasError(true)}
            />
          ) : (
            <div className="bg-red-50 w-full h-full flex items-center justify-center">
              <span className="text-[#cc0000] font-black text-xl">Z</span>
            </div>
          )}
          {!isLoaded && !hasError && (
            <div className="absolute inset-0 bg-slate-50 animate-pulse" />
          )}
        </div>

        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight text-[#cc0000] leading-none mb-1">ZION</h1>
          <p className="text-[10px] font-medium text-slate-500 tracking-[0.2em] uppercase leading-none">RESTAURANT & BAKERY</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <button 
            ref={ref}
            onClick={onCartClick}
            className={`relative group p-3.5 rounded-2xl bg-white shadow-md hover:shadow-xl transition-all active:scale-90 active:shadow-inner border border-slate-100 flex items-center justify-center min-w-[54px] ${cartCount > 0 ? 'ring-2 ring-red-500 ring-offset-2 animate-pulse-subtle' : ''}`}
            aria-label="View Cart"
          >
            <i className="fa-solid fa-cart-shopping text-xl text-slate-700"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#cc0000] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
          
          {/* Visual Pointer / Tooltip */}
          {cartCount > 0 && (
            <div className="absolute top-full right-0 mt-3 animate-bounce shadow-2xl z-50">
              <div className="bg-[#cc0000] text-white text-[10px] font-black px-3 py-1.5 rounded-full whitespace-nowrap uppercase tracking-widest relative">
                Checkout Here
                <div className="absolute -top-1 right-5 w-2 h-2 bg-[#cc0000] rotate-45" />
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
});

export default Navbar;
