
import React, { useState } from 'react';
import { OrderDetails } from '../types';
import { DELIVERY_FEE, CURRENCY } from '../constants';

interface Props {
  onClose: () => void;
  onSubmit: (details: OrderDetails) => void;
}

const OrderModal: React.FC<Props> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState<OrderDetails>({
    name: '',
    location: '',
    phone: '',
    method: 'delivery'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && (formData.method === 'pickup' || formData.location) && formData.phone) {
      onSubmit(formData);
    }
  };

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white rounded-[3rem] p-8 shadow-2xl animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto no-scrollbar">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-red-50 text-[#cc0000] rounded-3xl flex items-center justify-center mx-auto mb-4">
            <i className={`fa-solid ${formData.method === 'delivery' ? 'fa-truck-fast' : 'fa-store'} text-3xl`}></i>
          </div>
          <h2 className="text-3xl font-bold text-slate-800">Order Details</h2>
          <p className="text-slate-500">Almost there! Complete your order.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex p-1 bg-slate-100 rounded-2xl gap-1">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, method: 'delivery' })}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${formData.method === 'delivery' ? 'bg-white text-[#cc0000] shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Delivery (+{DELIVERY_FEE.toLocaleString()} {CURRENCY})
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, method: 'pickup' })}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${formData.method === 'pickup' ? 'bg-white text-[#cc0000] shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Self Pickup
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600 ml-2 uppercase tracking-wide">Your Name</label>
            <input 
              required
              type="text" 
              placeholder="Full Name"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-[#cc0000] focus:ring-4 focus:ring-red-500/10 outline-none transition-all text-slate-800 font-medium"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600 ml-2 uppercase tracking-wide">Phone Number</label>
            <input 
              required
              type="tel" 
              placeholder="e.g. 0766..."
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-[#cc0000] focus:ring-4 focus:ring-red-500/10 outline-none transition-all text-slate-800 font-medium"
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          {formData.method === 'delivery' && (
            <div className="space-y-2 animate-in slide-in-from-top-4 duration-300">
              <label className="text-sm font-bold text-slate-600 ml-2 uppercase tracking-wide">Delivery Address</label>
              <textarea 
                required
                rows={3}
                placeholder="Where should we deliver?"
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-[#cc0000] focus:ring-4 focus:ring-red-500/10 outline-none transition-all text-slate-800 font-medium resize-none"
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-4 px-6 rounded-2xl font-bold text-slate-500 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 py-4 px-6 bg-[#cc0000] text-white rounded-2xl font-bold shadow-lg hover:shadow-xl active:scale-95 transition-all"
            >
              Complete Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;
