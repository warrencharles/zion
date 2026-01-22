
import React, { useState } from 'react';
import { PaymentMethod } from '../types';
import { CURRENCY } from '../constants';

interface Props {
  total: number;
  onBack: () => void;
  onComplete: (method: PaymentMethod, phone?: string) => void;
}

const PaymentModal: React.FC<Props> = ({ total, onBack, onComplete }) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('mpesa');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState<'selection' | 'processing'>('selection');

  const methods = [
    { id: 'mpesa', name: 'Vodacom M-Pesa', color: 'bg-red-600', icon: 'fa-v' },
    { id: 'tigopesa', name: 'Tigo Pesa', color: 'bg-blue-600', icon: 'fa-t' },
    { id: 'airtelmoney', name: 'Airtel Money', color: 'bg-red-500', icon: 'fa-a' },
    { id: 'halo-pesa', name: 'Halotel Halopesa', color: 'bg-orange-500', icon: 'fa-h' },
    { id: 'cash', name: 'Pay on Delivery / Cash', color: 'bg-slate-800', icon: 'fa-money-bill-wave' }
  ];

  const handlePay = () => {
    if (selectedMethod === 'cash') {
      onComplete('cash');
    } else {
      setStep('processing');
      setTimeout(() => {
        onComplete(selectedMethod, phone);
      }, 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-[140] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-xl" onClick={onBack} />
      <div className="relative w-full max-w-lg bg-white rounded-[3rem] p-8 shadow-2xl animate-in zoom-in duration-300">
        
        {step === 'selection' ? (
          <>
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-4">
                <i className="fa-solid fa-shield-halved text-3xl"></i>
              </div>
              <h2 className="text-3xl font-black text-slate-800">Secure Payment</h2>
              <p className="text-slate-500">Choose your preferred payment method</p>
            </div>

            <div className="space-y-3 mb-8">
              {methods.map(m => (
                <button
                  key={m.id}
                  onClick={() => setSelectedMethod(m.id as PaymentMethod)}
                  className={`w-full p-5 rounded-2xl flex items-center justify-between border-2 transition-all ${selectedMethod === m.id ? 'border-[#cc0000] bg-red-50' : 'border-slate-100 hover:border-slate-200'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 ${m.color} rounded-xl flex items-center justify-center text-white`}>
                      <i className={`fa-solid ${m.icon}`}></i>
                    </div>
                    <span className="font-bold text-slate-700">{m.name}</span>
                  </div>
                  {selectedMethod === m.id && <i className="fa-solid fa-circle-check text-[#cc0000]"></i>}
                </button>
              ))}
            </div>

            {selectedMethod !== 'cash' && (
              <div className="mb-8 space-y-2 animate-in slide-in-from-top-4">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2">Mobile Number (Tanzania)</label>
                <input 
                  type="tel" 
                  placeholder="07XX XXX XXX"
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-[#cc0000] outline-none font-bold"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
              </div>
            )}

            <div className="flex gap-4">
              <button onClick={onBack} className="flex-1 py-4 font-bold text-slate-400 hover:text-slate-600 transition-colors">Back</button>
              <button 
                onClick={handlePay}
                disabled={selectedMethod !== 'cash' && phone.length < 10}
                className="flex-[2] py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl disabled:opacity-50"
              >
                Confirm • {CURRENCY} {total.toLocaleString()}
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-20 animate-pulse">
            <div className="relative w-32 h-32 mx-auto mb-10">
              <div className="absolute inset-0 border-4 border-emerald-500 rounded-full animate-ping"></div>
              <div className="relative z-10 w-full h-full bg-emerald-500 rounded-full flex items-center justify-center text-white">
                <i className="fa-solid fa-mobile-screen-button text-5xl"></i>
              </div>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-2">Awaiting Approval</h3>
            <p className="text-slate-500 max-w-xs mx-auto">
              Please check your phone for the <strong>{selectedMethod.toUpperCase()}</strong> prompt and enter your PIN to complete.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
