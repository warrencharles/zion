
import React from 'react';
import { CartItem } from '../types';
import { CURRENCY } from '../constants';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  total: number;
  onRemove: (id: string, instructions?: string) => void;
  onUpdateQty: (id: string, delta: number, instructions?: string) => void;
  onCheckout: () => void;
}

const CartSidebar: React.FC<Props> = ({ isOpen, onClose, cart, total, onRemove, onUpdateQty, onCheckout }) => {
  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[110] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white z-[120] shadow-2xl transition-transform duration-500 ease-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between border-b border-slate-100">
            <h2 className="text-2xl font-bold text-slate-800">Your Basket</h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full transition-colors">
              <i className="fa-solid fa-xmark text-xl text-slate-400"></i>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center">
                  <i className="fa-solid fa-basket-shopping text-4xl text-slate-200"></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Your basket is empty</h3>
                  <p className="text-slate-400">Time to add some delicious treats!</p>
                </div>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div key={`${item.id}-${idx}`} className="flex gap-4 group animate-in fade-in slide-in-from-right-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-sm flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h4 className="font-bold text-slate-800">{item.name}</h4>
                      <button onClick={() => onRemove(item.id, item.instructions)} className="text-slate-300 hover:text-red-500 transition-colors">
                        <i className="fa-solid fa-trash-can text-sm"></i>
                      </button>
                    </div>
                    {item.instructions && (
                      <p className="text-[10px] text-slate-400 italic bg-slate-50 p-1.5 rounded-lg border border-slate-100 my-1">
                        " {item.instructions} "
                      </p>
                    )}
                    <p className="text-xs text-slate-400 mb-3">{CURRENCY} {item.price.toLocaleString()}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-1 border border-slate-100">
                        <button 
                          onClick={() => onUpdateQty(item.id, -1, item.instructions)}
                          className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-slate-600 hover:bg-[#cc0000] hover:text-white transition-all active:scale-90"
                        >
                          <i className="fa-solid fa-minus text-xs"></i>
                        </button>
                        <span className="font-bold text-slate-800 w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQty(item.id, 1, item.instructions)}
                          className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-slate-600 hover:bg-[#cc0000] hover:text-white transition-all active:scale-90"
                        >
                          <i className="fa-solid fa-plus text-xs"></i>
                        </button>
                      </div>
                      <span className="font-bold text-slate-900">
                        {CURRENCY} {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-6 border-t border-slate-100 bg-slate-50/50">
              <div className="flex justify-between items-center mb-6">
                <span className="text-slate-500 font-medium">Subtotal</span>
                <span className="text-2xl font-bold text-slate-900">{CURRENCY} {total.toLocaleString()}</span>
              </div>
              <button 
                onClick={onCheckout}
                className="w-full py-5 bg-[#cc0000] text-white rounded-2xl font-bold text-lg shadow-[0_15px_30px_-5px_rgba(204,0,0,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
              >
                Go to Checkout <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
