
import React, { useState } from 'react';
import { AdminUser } from '../types';

interface Props {
  admins: AdminUser[];
  onClose: () => void;
  onSuccess: (admin: AdminUser) => void;
}

const AdminLogin: React.FC<Props> = ({ admins, onClose, onSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const admin = admins.find(a => a.username === username && a.password === password);
    if (admin) {
      onSuccess(admin);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-[3rem] p-10 shadow-2xl animate-in zoom-in duration-300">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#cc0000] text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <i className="fa-solid fa-lock text-2xl"></i>
          </div>
          <h2 className="text-2xl font-black text-slate-800">Secure Entry</h2>
          <p className="text-slate-500">Authorized personnel only</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            type="text" 
            placeholder="Username"
            className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none font-bold focus:border-[#cc0000]"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="Access Key"
            className={`w-full px-6 py-4 rounded-2xl bg-slate-50 border text-center text-2xl tracking-[0.3em] transition-all outline-none font-bold
              ${error ? 'border-red-500 bg-red-50 text-red-500' : 'border-slate-100 focus:border-[#cc0000]'}
            `}
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          {error && <p className="text-xs text-red-500 font-bold text-center mt-2">Login failed. Try again.</p>}

          <button type="submit" className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-black transition-all">
            Authenticate
          </button>
        </form>

        <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Demo Credentials</p>
          <div className="space-y-1">
            <p className="text-xs text-slate-600 font-bold">Super: <span className="text-[#cc0000]">superadmin</span> / <span className="text-slate-900">1234</span></p>
            <p className="text-xs text-slate-600 font-bold">Staff: <span className="text-[#cc0000]">staff1</span> / <span className="text-slate-900">1234</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
