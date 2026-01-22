
import React, { useState, useMemo } from 'react';
import { OrderRecord, OrderStatus, AdminUser, ActivityLog, Product, Category } from '../types';
import { CURRENCY } from '../constants';

interface Props {
  currentAdmin: AdminUser;
  orders: OrderRecord[];
  admins: AdminUser[];
  activities: ActivityLog[];
  products: Product[];
  updateStatus: (id: string, status: OrderStatus) => void;
  onLogout: () => void;
  onAddAdmin: (admin: AdminUser) => void;
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
}

const AdminDashboard: React.FC<Props> = ({ 
  currentAdmin, orders, admins, activities, products, updateStatus, 
  onLogout, onAddAdmin, onAddProduct, onUpdateProduct, onDeleteProduct 
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'logs' | 'admins' | 'products'>('orders');
  const [orderFilter, setOrderFilter] = useState<OrderStatus | 'all'>('all');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Stats Calculations
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, o) => o.status !== 'cancelled' ? sum + o.total : sum, 0);
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const completedOrders = orders.filter(o => o.status === 'completed').length;
    const todayOrders = orders.filter(o => {
        const d = new Date(o.date);
        const today = new Date();
        return d.getDate() === today.getDate() && d.getMonth() === today.getMonth();
    }).length;
    return { totalRevenue, pendingOrders, completedOrders, todayOrders };
  }, [orders]);

  const filteredOrders = orders.filter(o => orderFilter === 'all' || o.status === orderFilter);

  const getStatusColor = (status: OrderStatus) => {
    switch(status) {
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'preparing': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'delivery': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'completed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'cancelled': return 'bg-slate-100 text-slate-500 border-slate-200';
    }
  };

  const navItems = (['orders', 'products', 'logs', 'admins'] as const).filter(tab => {
    if ((tab === 'admins' || tab === 'logs') && currentAdmin.role !== 'super') return false;
    return true;
  });

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
      {/* 1. TOP NAVIGATION */}
      <nav className="h-20 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-3">
          {/* Hamburger Menu for Mobile */}
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
          >
            <i className="fa-solid fa-bars-staggered text-xl"></i>
          </button>

          <div className="w-10 h-10 bg-[#cc0000] rounded-xl flex items-center justify-center text-white shadow-lg">
            <i className="fa-solid fa-crown text-sm"></i>
          </div>
          <div className="hidden sm:block">
            <h1 className="font-black text-lg text-slate-900 tracking-tight leading-none mb-1 uppercase">Zion Admin</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{currentAdmin.name}</p>
          </div>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden md:flex bg-slate-100 p-1 rounded-xl gap-1">
          {navItems.map(tab => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`px-5 py-2 rounded-lg text-[10px] font-black transition-all uppercase tracking-widest ${activeTab === tab ? 'bg-white text-[#cc0000] shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-3">
          <button onClick={() => setShowLogoutConfirm(true)} className="px-4 py-2 bg-slate-50 text-slate-400 hover:text-[#cc0000] border border-slate-200 rounded-xl transition-all flex items-center gap-2 font-black text-[10px] uppercase">
             <span className="hidden sm:inline">Logout</span>
             <i className="fa-solid fa-right-from-bracket"></i>
          </button>
        </div>
      </nav>

      {/* 2. MOBILE SIDE PANEL (DRAWER) - Side navigation for mobile */}
      <div 
        className={`fixed inset-0 z-[100] transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
        <div className={`absolute top-0 left-0 h-full w-[280px] bg-white shadow-2xl transition-transform duration-300 ease-out transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-[#cc0000] rounded-lg flex items-center justify-center text-white">
                    <i className="fa-solid fa-crown text-xs"></i>
                 </div>
                 <span className="font-black text-slate-900 uppercase text-xs tracking-widest">Navigation</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-300 hover:text-slate-600">
                <i className="fa-solid fa-xmark text-xl"></i>
              </button>
            </div>
            
            <div className="flex-1 p-4 space-y-2 overflow-y-auto">
              {navItems.map(tab => (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-black transition-all uppercase tracking-widest ${activeTab === tab ? 'bg-red-50 text-[#cc0000]' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}`}
                >
                  <i className={`fa-solid ${tab === 'orders' ? 'fa-box' : tab === 'products' ? 'fa-utensils' : tab === 'logs' ? 'fa-list-check' : 'fa-user-gear'} w-5 text-center`}></i>
                  {tab}
                </button>
              ))}
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50">
               <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400">
                    <i className="fa-solid fa-user"></i>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active User</p>
                    <p className="text-xs font-bold text-slate-800">{currentAdmin.name}</p>
                  </div>
               </div>
               <button 
                onClick={() => { setIsMobileMenuOpen(false); setShowLogoutConfirm(true); }}
                className="w-full py-4 bg-white border border-slate-200 rounded-xl text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-[#cc0000] hover:border-[#cc0000] transition-all"
               >
                 Exit System
               </button>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full space-y-8 overflow-y-auto">
        
        {/* Intelligence / Analytics Row */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            { label: 'Revenue', value: `${CURRENCY} ${stats.totalRevenue.toLocaleString()}`, icon: 'fa-money-bill-trend-up', color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Total Orders', value: orders.length, icon: 'fa-box-open', color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Today', value: stats.todayOrders, icon: 'fa-calendar-day', color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Pending', value: stats.pendingOrders, icon: 'fa-clock', color: 'text-amber-600', bg: 'bg-amber-50' }
          ].map((card, i) => (
            <div key={i} className="bg-white p-4 md:p-6 rounded-2xl md:rounded-[2rem] border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center sm:items-center gap-4 text-center sm:text-left">
              <div className={`w-10 h-10 md:w-14 md:h-14 ${card.bg} ${card.color} rounded-xl md:rounded-2xl flex items-center justify-center text-lg md:text-xl`}>
                <i className={`fa-solid ${card.icon}`}></i>
              </div>
              <div>
                <p className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">{card.label}</p>
                <h3 className="text-sm md:text-xl font-black text-slate-900 truncate">{card.value}</h3>
              </div>
            </div>
          ))}
        </section>

        {/* Tab Content */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Orders Registry</h2>
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto pb-2 sm:pb-0">
                {(['all', 'pending', 'preparing', 'delivery', 'completed'] as const).map(s => (
                  <button key={s} onClick={() => setOrderFilter(s)} className={`px-3 py-2 rounded-lg text-[9px] font-black border transition-all uppercase tracking-tight whitespace-nowrap ${orderFilter === s ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-400 border-slate-200'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:gap-6">
              {filteredOrders.length === 0 ? (
                <div className="bg-white py-16 rounded-3xl text-center border-2 border-dashed border-slate-100">
                  <i className="fa-solid fa-clipboard-list text-5xl text-slate-100 mb-4"></i>
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">No orders in this category</h3>
                </div>
              ) : (
                filteredOrders.map(order => (
                  <div key={order.id} className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm hover:shadow-md transition-all">
                    <div className="flex flex-col lg:flex-row justify-between gap-6 mb-6 border-b border-slate-50 pb-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-[#cc0000]">
                           <i className="fa-solid fa-receipt text-xl"></i>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-lg font-black text-slate-900">#{order.id}</h4>
                            <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase border ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">
                            {new Date(order.date).toLocaleString()} • {order.paymentMethod.toUpperCase()}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => updateStatus(order.id, 'preparing')} className="flex-1 sm:flex-none px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-[9px] font-black uppercase tracking-tight hover:bg-blue-600 hover:text-white transition-all">Preparing</button>
                        <button onClick={() => updateStatus(order.id, 'delivery')} className="flex-1 sm:flex-none px-4 py-2 bg-purple-50 text-purple-600 rounded-lg text-[9px] font-black uppercase tracking-tight hover:bg-purple-600 hover:text-white transition-all">Shipping</button>
                        <button onClick={() => updateStatus(order.id, 'completed')} className="flex-1 sm:flex-none px-4 py-2 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-black uppercase tracking-tight hover:bg-emerald-600 hover:text-white transition-all">Complete</button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-sm">
                        <h5 className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">Customer info</h5>
                        <p className="font-bold text-slate-800">{order.details.name}</p>
                        <p className="text-[#cc0000] font-black text-xs">{order.details.phone}</p>
                        {order.details.method === 'delivery' && (
                          <p className="mt-2 text-[11px] text-slate-500 italic bg-slate-50 p-3 rounded-xl border border-slate-100">{order.details.location}</p>
                        )}
                      </div>
                      <div className="md:col-span-2">
                         <h5 className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">Bill breakdown</h5>
                         <div className="space-y-2">
                            {order.items.map((it, i) => (
                              <div key={i} className="flex justify-between items-center text-xs">
                                <span className="text-slate-600"><span className="font-black text-[#cc0000]">{it.quantity}x</span> {it.name}</span>
                                <span className="font-bold text-slate-900">{CURRENCY} {(it.price * it.quantity).toLocaleString()}</span>
                              </div>
                            ))}
                            <div className="pt-4 border-t border-slate-100 flex justify-between items-end">
                               <p className="text-sm font-black text-[#cc0000] uppercase tracking-tighter">Total: {CURRENCY} {order.total.toLocaleString()}</p>
                            </div>
                         </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Inventory</h2>
              <button 
                onClick={() => { setEditingProduct(null); setShowAddProduct(true); }}
                className="px-4 py-2.5 bg-[#cc0000] text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all flex items-center gap-2"
              >
                <i className="fa-solid fa-plus"></i> Add Item
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">Product</th>
                      <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Category</th>
                      <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Price</th>
                      <th className="px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-3">
                              <img src={p.image} className="w-10 h-10 rounded-lg object-cover border border-slate-100 shadow-sm" />
                              <span className="font-bold text-slate-800 text-xs sm:text-sm">{p.name}</span>
                           </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                           <span className="px-2 py-0.5 rounded bg-slate-100 text-[8px] font-black text-slate-400 uppercase">{p.category}</span>
                        </td>
                        <td className="px-6 py-4 text-center font-bold text-slate-900 text-xs">{CURRENCY} {p.price.toLocaleString()}</td>
                        <td className="px-6 py-4 text-right">
                           <div className="flex justify-end gap-1.5">
                              <button onClick={() => { setEditingProduct(p); setShowAddProduct(true); }} className="w-8 h-8 rounded-lg bg-slate-50 text-slate-400 hover:text-indigo-600 transition-colors flex items-center justify-center">
                                <i className="fa-solid fa-pen text-[10px]"></i>
                              </button>
                              <button onClick={() => { if(confirm('Are you sure?')) onDeleteProduct(p.id); }} className="w-8 h-8 rounded-lg bg-slate-50 text-slate-400 hover:text-[#cc0000] transition-colors flex items-center justify-center">
                                <i className="fa-solid fa-trash text-[10px]"></i>
                              </button>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
          </div>
        )}

        {activeTab === 'logs' && currentAdmin.role === 'super' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">System Activity</h2>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
               <div className="divide-y divide-slate-50">
                 {activities.length === 0 ? (
                   <div className="p-24 text-center">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <i className="fa-solid fa-bolt-lightning text-slate-200 text-3xl"></i>
                      </div>
                      <h3 className="text-slate-800 font-bold mb-1">No activities recorded</h3>
                      <p className="text-slate-400 text-sm">System events will appear here as they happen.</p>
                   </div>
                 ) : (
                   activities.map(log => (
                     <div key={log.id} className="p-6 flex items-start gap-5 hover:bg-slate-50 transition-colors group">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-[#cc0000] transition-colors">
                           <i className="fa-solid fa-clock-rotate-left text-xs"></i>
                        </div>
                        <div className="flex-1">
                           <div className="flex justify-between items-start mb-1">
                              <p className="text-sm font-bold text-slate-800">{log.action}</p>
                              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{new Date(log.timestamp).toLocaleTimeString()}</span>
                           </div>
                           <p className="text-xs text-slate-500">By <span className="font-black text-slate-900">{log.adminName}</span> • REF: {log.targetId}</p>
                        </div>
                     </div>
                   ))
                 )}
               </div>
            </div>
          </div>
        )}

        {activeTab === 'admins' && currentAdmin.role === 'super' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Staff Management</h2>
              <button 
                onClick={() => alert('Invite system under construction.')}
                className="px-4 py-2.5 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all flex items-center gap-2"
              >
                <i className="fa-solid fa-plus"></i> New Staff
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {admins.map(admin => (
                <div key={admin.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
                   <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-xl mb-4 ${admin.role === 'super' ? 'bg-[#cc0000]' : 'bg-slate-800'}`}>
                      <i className={`fa-solid ${admin.role === 'super' ? 'fa-shield-halved' : 'fa-user-tie'} text-2xl`}></i>
                   </div>
                   <h4 className="font-black text-slate-900 tracking-tight mb-1">{admin.name}</h4>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">@{admin.username}</p>
                   <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-[9px] font-black uppercase text-slate-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                      {admin.role} ROLE
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* 3. PREMIUM LOGOUT MODAL */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowLogoutConfirm(false)} />
          <div className="relative w-full max-w-[320px] bg-white rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in duration-200 text-center">
             <div className="w-16 h-16 bg-red-50 text-[#cc0000] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="fa-solid fa-power-off text-2xl"></i>
             </div>
             <h3 className="text-xl font-black text-slate-900 mb-2">Logout System</h3>
             <p className="text-slate-400 text-sm mb-8 font-medium">Safe passage home? Ensure all orders are updated.</p>
             <div className="flex flex-col gap-2">
                <button onClick={onLogout} className="w-full py-4 bg-[#cc0000] text-white rounded-xl font-black text-sm shadow-lg active:scale-95 transition-all">Yes, Sign Out</button>
                <button onClick={() => setShowLogoutConfirm(false)} className="w-full py-4 text-slate-400 font-bold hover:text-slate-600 text-xs">Return to Dashboard</button>
             </div>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {showAddProduct && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setShowAddProduct(false)} />
          <div className="relative w-full max-w-lg bg-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl animate-in slide-in-from-bottom-10 duration-500 max-h-[90vh] overflow-y-auto no-scrollbar">
             <h3 className="text-2xl font-black text-slate-900 mb-6 tracking-tight">{editingProduct ? 'Update Product' : 'Add New Item'}</h3>
             
             <form className="space-y-5" onSubmit={(e) => {
               e.preventDefault();
               const form = e.target as any;
               const data: Product = {
                 id: editingProduct?.id || Math.random().toString(36).substr(2, 5).toUpperCase(),
                 name: form.pname.value,
                 category: form.pcat.value as Category,
                 price: parseInt(form.pprice.value),
                 description: form.pdesc.value,
                 image: form.pimg.value
               };
               editingProduct ? onUpdateProduct(data) : onAddProduct(data);
               setShowAddProduct(false);
             }}>
                <div className="space-y-1.5">
                   <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Product Title</label>
                   <input required name="pname" defaultValue={editingProduct?.name} type="text" className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 font-bold focus:border-[#cc0000] outline-none text-sm" placeholder="e.g. Red Velvet Royale" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                    <select name="pcat" defaultValue={editingProduct?.category || Category.CAKES} className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 font-bold focus:border-[#cc0000] outline-none appearance-none text-sm">
                       {Object.values(Category).filter(c => c !== Category.ALL).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Price ({CURRENCY})</label>
                    <input required name="pprice" defaultValue={editingProduct?.price} type="number" className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 font-bold focus:border-[#cc0000] outline-none text-sm" />
                  </div>
                </div>

                <div className="space-y-1.5">
                   <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Direct Image URL</label>
                   <input required name="pimg" defaultValue={editingProduct?.image} type="text" className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 font-bold focus:border-[#cc0000] outline-none text-sm" placeholder="https://..." />
                </div>

                <div className="space-y-1.5">
                   <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Menu Description</label>
                   <textarea required name="pdesc" defaultValue={editingProduct?.description} rows={3} className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 font-bold focus:border-[#cc0000] outline-none resize-none text-sm" placeholder="Ingredients and special notes..."></textarea>
                </div>

                <div className="flex gap-4 pt-4">
                   <button type="button" onClick={() => setShowAddProduct(false)} className="flex-1 py-4 font-bold text-slate-400 text-xs">Discard</button>
                   <button type="submit" className="flex-[2] py-4 bg-slate-900 text-white rounded-xl font-black text-sm shadow-xl active:scale-95 transition-all">
                     {editingProduct ? 'Update Inventory' : 'Publish Product'}
                   </button>
                </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
