
import React from 'react';
import { SOCIAL_LINKS, DISPLAY_PHONE, BUSINESS_HOURS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="mt-24 bg-white border-t border-slate-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand & Socials */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#cc0000] flex items-center justify-center text-white shadow-lg">
                <i className="fa-solid fa-crown"></i>
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Zion Bakery</h2>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Mbeya's finest destination for gourmet cakes, authentic pizza, and premium dining. Experience the excellence of Zion.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href={SOCIAL_LINKS.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-[#cc0000] hover:text-white transition-all shadow-sm"
              >
                <i className="fa-brands fa-instagram text-lg"></i>
              </a>
              <a 
                href={SOCIAL_LINKS.tiktok} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-black hover:text-white transition-all shadow-sm"
              >
                <i className="fa-brands fa-tiktok text-lg"></i>
              </a>
              <a 
                href={SOCIAL_LINKS.maps} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
              >
                <i className="fa-solid fa-location-dot text-lg"></i>
              </a>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-6">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Operating Hours</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm font-bold text-slate-700">
                <span>Mon – Sun</span>
                <span className="text-[#cc0000]">8:00 AM – 10:00 PM</span>
              </div>
              <p className="text-[10px] text-slate-400 italic">Open daily to serve you the freshest flavors in Mbeya.</p>
            </div>
          </div>

          {/* Contact & Location */}
          <div className="space-y-6">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Find Us</h3>
            <div className="space-y-4">
              <a 
                href={SOCIAL_LINKS.maps} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <i className="fa-solid fa-map-pin"></i>
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">Mbeya, Tanzania</p>
                  <p className="text-xs text-slate-400">Tap to view on Google Maps</p>
                </div>
              </a>
              <a href={`tel:${DISPLAY_PHONE}`} className="group flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">{DISPLAY_PHONE}</p>
                  <p className="text-xs text-slate-400">Call us for inquiries</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
            © {new Date().getFullYear()} Zion Bakery Mbeya. Built with Excellence.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest cursor-pointer hover:text-[#cc0000] transition-colors">Privacy</span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest cursor-pointer hover:text-[#cc0000] transition-colors">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
