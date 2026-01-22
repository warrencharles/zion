
import React, { useState, useMemo, useEffect } from 'react';
import { Product } from '../types';
import { PRODUCTS, CURRENCY } from '../constants';

interface Props {
  product: Product;
  cartCount: number;
  onCartClick: () => void;
  onClose: () => void;
  onAddToCart: (product: Product, instructions: string, quantity: number, e?: React.MouseEvent) => void;
  onProductClick: (product: Product) => void;
}

const ProductDetailView: React.FC<Props> = ({ product, cartCount, onCartClick, onClose, onAddToCart, onProductClick }) => {
  const [instructions, setInstructions] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Smooth scroll to top when product changes
  useEffect(() => {
    const container = document.getElementById('detail-view-container');
    if (container) container.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const relatedItems = useMemo(() => {
    return PRODUCTS
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 8);
  }, [product]);

  return (
    <div 
      id="detail-view-container"
      className="fixed inset-0 z-[35] bg-white animate-in slide-in-from-bottom duration-500 flex flex-col overflow-y-auto no-scrollbar pt-20"
    >
      {/* 1. FIXED FLOATING BACK BUTTON - Positioned exactly below the 80px Navbar */}
      <div className="fixed top-[88px] left-4 md:left-8 z-[50]">
        <button 
          onClick={onClose}
          className="group flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-2xl shadow-xl hover:shadow-[#cc0000]/20 hover:border-[#cc0000] transition-all active:scale-90"
          aria-label="Back to menu"
        >
          <i className="fa-solid fa-arrow-left text-[#cc0000] group-hover:-translate-x-1 transition-transform text-sm"></i>
          <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Back to Menu</span>
        </button>
      </div>

      {/* 2. PREMIUM HERO SECTION */}
      <div className="relative w-full flex flex-col items-center justify-center py-12 md:py-24 bg-slate-50/50">
        {/* Soft background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[50%] bg-[#cc0000]/5 blur-[120px] rounded-full pointer-events-none" />

        {/* Double Border Frame */}
        <div className="relative z-10 px-6 py-2 animate-in zoom-in duration-700">
          <div className="relative p-2.5 bg-white shadow-2xl rounded-sm border-[12px] border-[#cc0000]">
             <div className="border border-[#cc0000] p-2 bg-white">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full max-w-[85vw] md:max-w-[500px] h-auto max-h-[50vh] object-contain block"
                />
             </div>
          </div>
        </div>

        {/* COMPACT IDENTITY BLOCKS (As requested, reduced size) */}
        <div className="relative z-20 w-full max-w-5xl px-4 flex flex-col md:flex-row items-center md:items-center justify-between gap-6 mt-10 md:-mt-8">
          
          {/* Compact Name Block */}
          <div className="bg-white px-8 py-5 md:px-12 md:py-7 rounded-[2rem] md:rounded-tr-[4rem] md:rounded-br-[4rem] md:rounded-l-2xl shadow-2xl border border-slate-100 flex flex-col items-center md:items-start text-center md:text-left min-w-[280px]">
            <div className="inline-block bg-[#cc0000] text-white px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-[0.2em] mb-3">
              ZION {product.category}
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
              {product.name}
            </h2>
          </div>

          {/* Compact Price Block */}
          <div className="bg-[#cc0000] p-1.5 rounded-3xl md:rounded-[2.5rem] shadow-2xl border-4 border-white">
            <div className="bg-[#cc0000] px-8 py-4 md:px-12 md:py-6 rounded-2xl md:rounded-[2.2rem] flex flex-col items-center">
              <span className="text-[8px] text-white/60 font-black uppercase tracking-widest mb-1">Authentic Flavor</span>
              <div className="text-2xl md:text-4xl font-black text-white whitespace-nowrap">
                {CURRENCY} {product.price.toLocaleString()}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 3. ORDERING CONTENT AREA */}
      <div className="w-full bg-white px-6 md:px-16 pt-16 pb-32">
        <div className="max-w-7xl mx-auto flex flex-col gap-14">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
            {/* Description Area */}
            <div className="lg:col-span-2 space-y-12">
              <section>
                <div className="flex items-center gap-4 mb-8">
                   <div className="h-0.5 w-12 bg-[#cc0000] rounded-full"></div>
                   <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em]">Product Story</h4>
                </div>
                <p className="text-xl md:text-2xl text-slate-700 font-medium leading-relaxed italic opacity-80">
                  "{product.description}"
                </p>
              </section>

              <section className="space-y-6 pt-10 border-t border-slate-50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-red-50 flex items-center justify-center text-[#cc0000]">
                    <i className="fa-solid fa-signature text-sm"></i>
                  </div>
                  <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Special Requests</h4>
                </div>
                <textarea
                  placeholder="Example: 'Make it extra spicy', 'Write Happy Birthday on the box'..."
                  className="w-full p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 focus:border-[#cc0000] focus:ring-8 focus:ring-red-500/5 outline-none transition-all text-slate-800 font-medium text-lg min-h-[160px] shadow-inner"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                />
              </section>
            </div>

            {/* Sticky Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-white border border-slate-100 rounded-[3rem] p-10 space-y-10 shadow-2xl ring-1 ring-slate-100">
                <div className="flex flex-col gap-6">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Adjust Quantity</span>
                  <div className="flex items-center justify-between bg-slate-50 p-2 rounded-[2rem] border border-slate-100 shadow-inner">
                    <button 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-slate-600 hover:bg-[#cc0000] hover:text-white shadow-sm transition-all active:scale-90"
                    >
                      <i className="fa-solid fa-minus text-xs"></i>
                    </button>
                    <span className="font-black text-3xl text-slate-900 w-12 text-center">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(q => q + 1)}
                      className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-slate-600 hover:bg-[#cc0000] hover:text-white shadow-sm transition-all active:scale-90"
                    >
                      <i className="fa-solid fa-plus text-xs"></i>
                    </button>
                  </div>
                </div>

                <div className="space-y-2 pt-8 border-t border-slate-100 text-center">
                  <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Subtotal Value</div>
                  <div className="text-[#cc0000] font-black text-4xl md:text-5xl tracking-tighter">
                    {CURRENCY} {(product.price * quantity).toLocaleString()}
                  </div>
                </div>

                <button 
                  onClick={(e) => onAddToCart(product, instructions, quantity, e)}
                  className="w-full py-6 bg-[#cc0000] text-white rounded-[2rem] font-black text-lg shadow-[0_20px_50px_-10px_rgba(204,0,0,0.4)] hover:scale-[1.03] active:scale-[0.97] transition-all flex items-center justify-center gap-4 group border-4 border-white/20"
                >
                  Add to Basket
                  <i className="fa-solid fa-cart-shopping group-hover:translate-x-1 transition-transform"></i>
                </button>
              </div>
            </div>
          </div>

          {/* Related Items Section */}
          <section className="mt-16 pt-20 border-t border-slate-100">
            <div className="flex items-center gap-5 mb-12">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-[#cc0000] shadow-sm">
                <i className="fa-solid fa-star text-lg"></i>
              </div>
              <div>
                 <h4 className="text-2xl font-black text-slate-900 tracking-tight">You might also like</h4>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Premium Zion Recommendations</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
              {relatedItems.map(item => (
                <div key={item.id} className="group space-y-4">
                  <div className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-slate-100 shadow-sm border-2 border-slate-50 p-2 hover:shadow-2xl transition-all">
                    <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-slate-100 bg-white">
                       <img 
                        src={item.image} 
                        alt={item.name} 
                        onClick={() => onProductClick(item)}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 cursor-pointer" 
                      />
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(item, '', 1, e);
                      }}
                      className="absolute top-5 right-5 w-10 h-10 bg-white/95 backdrop-blur-md rounded-xl flex items-center justify-center text-[#cc0000] shadow-xl border border-white hover:bg-[#cc0000] hover:text-white transition-all active:scale-90"
                    >
                      <i className="fa-solid fa-plus text-sm"></i>
                    </button>
                  </div>
                  <div onClick={() => onProductClick(item)} className="cursor-pointer px-2 text-center sm:text-left">
                    <h5 className="font-bold text-slate-800 group-hover:text-[#cc0000] transition-colors truncate">{item.name}</h5>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-tighter">{CURRENCY} {item.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default ProductDetailView;
