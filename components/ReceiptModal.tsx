
import React from 'react';
import { CartItem, OrderDetails } from '../types';
import { CURRENCY, DELIVERY_FEE } from '../constants';

interface Props {
  cart: CartItem[];
  total: number;
  details: OrderDetails;
  onClose: () => void;
  onConfirm: () => void;
}

const ReceiptModal: React.FC<Props> = ({ cart, total, details, onClose, onConfirm }) => {
  const date = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryCost = details.method === 'delivery' ? DELIVERY_FEE : 0;
  const finalTotal = subtotal + deliveryCost;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-xl" onClick={onClose} />
      
      <div className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl animate-in slide-in-from-bottom-10 duration-500 overflow-hidden">
        <div className="h-4 w-full flex">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="flex-1 h-full bg-slate-100 border-r border-white transform skew-x-12 first:rounded-tl-2xl last:rounded-tr-2xl" />
          ))}
        </div>

        <div className="p-8 sm:p-12 max-h-[80vh] overflow-y-auto no-scrollbar">
          <div className="text-center mb-10">
            <h1 className="text-2xl font-black text-[#cc0000] tracking-tighter mb-1 uppercase">Zion Restaurant</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em]">Official Order Summary</p>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-10 pb-8 border-b-2 border-dashed border-slate-100">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Customer</p>
              <p className="font-bold text-slate-800">{details.name}</p>
              <p className="text-sm text-slate-500">{details.phone}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Method</p>
              <p className={`font-bold uppercase text-sm ${details.method === 'delivery' ? 'text-blue-600' : 'text-green-600'}`}>
                {details.method === 'delivery' ? 'Home Delivery' : 'Self Pickup'}
              </p>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <p className="text-[10px] text-slate-400 font-bold uppercase">Basket Details</p>
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="font-bold text-slate-800 text-sm">{item.name}</p>
                  <p className="text-xs text-slate-400">{item.quantity} x {item.price.toLocaleString()}</p>
                </div>
                <p className="font-bold text-slate-800 text-sm">
                  {CURRENCY} {(item.price * item.quantity).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-6 border-t border-slate-100 mb-10">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-bold text-slate-800">{CURRENCY} {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Delivery Fee</span>
              <span className="font-bold text-slate-800">
                {details.method === 'delivery' ? `${CURRENCY} ${DELIVERY_FEE.toLocaleString()}` : 'FREE'}
              </span>
            </div>
            <div className="flex justify-between items-end pt-2">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Total Amount</p>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                  {CURRENCY} {finalTotal.toLocaleString()}
                </h2>
              </div>
              <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg">
                 <i className="fa-solid fa-check text-white text-xl"></i>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button 
              onClick={onConfirm}
              className="w-full py-5 bg-[#25D366] text-white rounded-2xl font-bold text-lg shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              <i className="fa-brands fa-whatsapp text-2xl"></i>
              Send to WhatsApp
            </button>
            <button 
              onClick={onClose}
              className="w-full py-4 text-slate-400 font-bold hover:text-slate-600 transition-colors"
            >
              Modify Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
