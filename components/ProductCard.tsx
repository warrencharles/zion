
import React from 'react';
import { Product } from '../types';
import { CURRENCY } from '../constants';

interface Props {
  product: Product;
  onAdd: (e: React.MouseEvent) => void;
  onClick: () => void;
}

const ProductCard: React.FC<Props> = ({ product, onAdd, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative bg-white rounded-[2.5rem] p-4 shadow-md hover:shadow-2xl transition-all duration-500 border border-slate-50 hover:-translate-y-2 cursor-pointer"
    >
      {/* Outer classic border wrapper */}
      <div className="relative aspect-square rounded-[2rem] overflow-hidden mb-5 bg-slate-100 flex items-center justify-center border-[6px] border-[#cc0000]/10 p-2">
        {/* Inner classic border wrapper */}
        <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden border-2 border-[#cc0000]/20 flex items-center justify-center bg-white">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                const icon = document.createElement('i');
                icon.className = 'fa-solid fa-utensils text-4xl text-slate-200';
                parent.appendChild(icon);
              }
            }}
          />
        </div>
        
        <div className="absolute top-6 right-6 z-10">
          <button 
            onClick={(e) => { e.stopPropagation(); onAdd(e); }}
            className="w-12 h-12 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg flex items-center justify-center text-[#cc0000] hover:bg-[#cc0000] hover:text-white transition-all active:scale-90 active:shadow-inner border border-white"
          >
            <i className="fa-solid fa-plus text-xl"></i>
          </button>
        </div>
      </div>
      
      <div className="px-2">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-slate-800 leading-tight group-hover:text-[#cc0000] transition-colors">
            {product.name}
          </h3>
          <span className="text-[10px] font-bold text-[#cc0000] bg-red-50 px-2 py-1 rounded-lg uppercase tracking-wider">
            {product.category}
          </span>
        </div>
        
        <p className="text-sm text-slate-500 line-clamp-2 mb-4 h-10">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Price</span>
            <span className="text-xl font-bold text-slate-900">
              {CURRENCY} {product.price.toLocaleString()}
            </span>
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); onAdd(e); }}
            className="px-6 py-2.5 bg-[#cc0000] text-white text-sm font-bold rounded-xl shadow-lg btn-3d btn-3d-red active:scale-95 transition-all"
          >
            Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
