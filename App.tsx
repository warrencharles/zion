
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Category, Product, CartItem, OrderDetails, OrderRecord, OrderStatus, AdminUser, AdminRole, ActivityLog, PaymentMethod } from './types';
import { PRODUCTS as INITIAL_PRODUCTS, PHONE_NUMBER, CURRENCY, DELIVERY_FEE } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import OrderModal from './components/OrderModal';
import ReceiptModal from './components/ReceiptModal';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';
import ProductDetailView from './components/ProductDetailView';
import PaymentModal from './components/PaymentModal';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [allProducts, setAllProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Animation State
  const [flyer, setFlyer] = useState<{ x: number, y: number } | null>(null);
  const cartIconRef = useRef<HTMLButtonElement>(null);

  // Admin & Security State
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(null);
  
  const [admins, setAdmins] = useState<AdminUser[]>([
    { id: '1', name: 'Zion Super Admin', username: 'superadmin', role: 'super', password: '1234' },
    { id: '2', name: 'James (Manager)', username: 'staff1', role: 'staff', password: '1234' }
  ]);
  
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [activities, setActivities] = useState<ActivityLog[]>([]);

  // Monitor Search for "admin" trigger
  useEffect(() => {
    if (searchQuery.toLowerCase() === 'admin' && !currentAdmin) {
      setShowAdminLogin(true);
    }
  }, [searchQuery, currentAdmin]);

  const logActivity = (action: string, targetId: string) => {
    if (!currentAdmin) return;
    const newLog: ActivityLog = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      adminId: currentAdmin.id,
      adminName: currentAdmin.name,
      action,
      targetId,
      timestamp: new Date().toISOString()
    };
    setActivities(prev => [newLog, ...prev]);
  };

  const filteredProducts = useMemo(() => {
    let result = allProducts;
    if (selectedCategory !== Category.ALL) result = result.filter(p => p.category === selectedCategory);
    if (searchQuery.trim() !== '' && searchQuery.toLowerCase() !== 'admin') {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return result;
  }, [selectedCategory, searchQuery, allProducts]);

  const addToCart = (product: Product, instructions: string = '', quantity: number = 1, event?: React.MouseEvent) => {
    if (event) {
      setFlyer({ x: event.clientX, y: event.clientY });
      setTimeout(() => setFlyer(null), 800);
    }

    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.id === product.id && (item.instructions || '') === instructions);
      if (existingIndex !== -1) {
        const updatedCart = [...prev];
        updatedCart[existingIndex] = { ...updatedCart[existingIndex], quantity: updatedCart[existingIndex].quantity + quantity };
        return updatedCart;
      }
      return [...prev, { ...product, quantity, instructions }];
    });
  };

  const removeFromCart = (productId: string, instructions?: string) => {
    setCart(prev => prev.filter(item => !(item.id === productId && item.instructions === instructions)));
  };

  const updateQuantity = (productId: string, delta: number, instructions?: string) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId && item.instructions === instructions) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartSubtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  const handleOrderDetails = (details: OrderDetails) => {
    setOrderDetails(details);
    setIsOrderModalOpen(false);
    setIsPaymentModalOpen(true);
  };

  const handlePaymentComplete = (method: PaymentMethod, phone?: string) => {
    if (!orderDetails) return;
    const deliveryCost = orderDetails.method === 'delivery' ? DELIVERY_FEE : 0;
    const finalTotal = cartSubtotal + deliveryCost;

    const newOrder: OrderRecord = {
      id: Math.random().toString(36).substr(2, 5).toUpperCase(),
      date: new Date().toISOString(),
      details: orderDetails,
      items: [...cart],
      total: finalTotal,
      status: 'pending',
      paymentMethod: method,
      paymentStatus: method === 'cash' ? 'pending' : 'paid',
      paymentPhone: phone
    };
    setOrders(prev => [newOrder, ...prev]);
    setIsPaymentModalOpen(false);
    setIsReceiptOpen(true);
  };

  const handleConfirmWhatsApp = () => {
    if (!orderDetails || orders.length === 0) return;
    const latestOrder = orders[0];
    
    const itemsList = cart.map(item => `• *${item.name}* x${item.quantity} = ${CURRENCY} ${(item.price * item.quantity).toLocaleString()}`).join('\n');
    const message = encodeURIComponent(
      `*ZION BAKERY ORDER #${latestOrder.id}*\n` +
      `---------------------------------\n` +
      `*Customer:* ${orderDetails.name}\n` +
      `*Payment:* ${latestOrder.paymentMethod.toUpperCase()} (${latestOrder.paymentStatus})\n` +
      `*Method:* ${orderDetails.method.toUpperCase()}\n` +
      `---------------------------------\n` +
      `*Items:*\n${itemsList}\n\n` +
      `*TOTAL:* ${CURRENCY} ${latestOrder.total.toLocaleString()}\n` +
      `---------------------------------\n` +
      `_Automated confirmation from Zion Web_`
    );

    window.open(`https://wa.me/${PHONE_NUMBER}?text=${message}`, '_blank');
    setCart([]);
    setIsReceiptOpen(false);
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    logActivity(`Status Update: Order #${orderId} marked as ${newStatus}`, orderId);
  };

  const handleAddAdmin = (newAdmin: AdminUser) => {
    setAdmins(prev => [...prev, newAdmin]);
    logActivity(`Management: Added new staff admin - ${newAdmin.name}`, newAdmin.id);
  };

  const handleAddProduct = (p: Product) => {
    setAllProducts(prev => [p, ...prev]);
    logActivity(`Inventory: Added new product - ${p.name}`, p.id);
  };

  const handleUpdateProduct = (updated: Product) => {
    setAllProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
    logActivity(`Inventory: Updated product details - ${updated.name}`, updated.id);
  };

  const handleDeleteProduct = (id: string) => {
    const product = allProducts.find(p => p.id === id);
    setAllProducts(prev => prev.filter(p => p.id !== id));
    logActivity(`Inventory: Deleted product - ${product?.name || id}`, id);
  };

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  if (currentAdmin) {
    return (
      <AdminDashboard 
        currentAdmin={currentAdmin}
        orders={orders} 
        activities={activities}
        admins={admins}
        products={allProducts}
        updateStatus={updateOrderStatus} 
        onLogout={() => setCurrentAdmin(null)}
        onAddAdmin={handleAddAdmin}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
      />
    );
  }

  return (
    <div className={`min-h-screen pb-20 transition-all duration-500 ${selectedProduct ? 'overflow-hidden max-h-screen' : ''}`}>
      <Navbar 
        ref={cartIconRef}
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)} 
      />
      
      {/* Flying Element Animation */}
      {flyer && (
        <div 
          className="fixed z-[999] pointer-events-none transition-all duration-[800ms] ease-in-out bg-[#cc0000] rounded-full w-8 h-8 flex items-center justify-center shadow-2xl animate-fly-to-cart"
          style={{
            left: flyer.x,
            top: flyer.y,
            '--target-x': `${(cartIconRef.current?.getBoundingClientRect().left || 0) - flyer.x + 20}px`,
            '--target-y': `${(cartIconRef.current?.getBoundingClientRect().top || 0) - flyer.y + 20}px`
          } as React.CSSProperties}
        >
           <i className="fa-solid fa-plus text-white text-xs"></i>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <Hero />
        
        <div id="menu-start" className="mt-12 max-w-2xl mx-auto">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
              <i className="fa-solid fa-magnifying-glass text-slate-400 group-focus-within:text-[#cc0000] transition-colors"></i>
            </div>
            <input 
              type="text"
              placeholder="Search for cakes, pizza, burgers..."
              className="w-full pl-14 pr-6 py-5 rounded-[2rem] bg-white border border-slate-100 shadow-lg focus:border-[#cc0000] focus:ring-4 focus:ring-red-500/5 outline-none transition-all text-slate-800 font-medium text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-8 mb-8">
          <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAdd={(e) => addToCart(product, '', 1, e)} 
              onClick={() => setSelectedProduct(product)}
            />
          ))}
        </div>
      </main>

      <Footer />

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        total={cartSubtotal}
        onRemove={removeFromCart}
        onUpdateQty={updateQuantity}
        onCheckout={() => { setIsCartOpen(false); setIsOrderModalOpen(true); }}
      />

      {isOrderModalOpen && <OrderModal onClose={() => setIsOrderModalOpen(false)} onSubmit={handleOrderDetails} />}
      {isPaymentModalOpen && <PaymentModal total={cartSubtotal + (orderDetails?.method === 'delivery' ? DELIVERY_FEE : 0)} onBack={() => { setIsPaymentModalOpen(false); setIsOrderModalOpen(true); }} onComplete={handlePaymentComplete} />}
      {isReceiptOpen && orderDetails && <ReceiptModal cart={cart} total={cartSubtotal} details={orderDetails} onClose={() => { setIsReceiptOpen(false); setCart([]); }} onConfirm={handleConfirmWhatsApp} />}
      {showAdminLogin && <AdminLogin admins={admins} onClose={() => { setShowAdminLogin(false); setSearchQuery(''); }} onSuccess={(admin) => { setCurrentAdmin(admin); setShowAdminLogin(false); setSearchQuery(''); }} />}
      
      {selectedProduct && (
        <ProductDetailView 
          product={selectedProduct} 
          cartCount={cartCount}
          onCartClick={() => setIsCartOpen(true)}
          onClose={() => setSelectedProduct(null)} 
          onAddToCart={addToCart} 
          onProductClick={(p) => setSelectedProduct(p)} 
        />
      )}
    </div>
  );
};

export default App;
