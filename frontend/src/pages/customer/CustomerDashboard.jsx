import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingBag, MapPin, RefreshCcw, Award, MessageSquare,
  LogOut, Search, ShoppingCart, ChevronRight, PackageCheck,
  CheckCircle2, Clock, Truck, Package
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import PerspectiveCard from '../../components/ui/PerspectiveCard';

const products = [
  { id: 1, name: 'Precision Steel Pipes', price: '₹240/unit', category: 'Steel', img: '/images/product_pipes.png' },
  { id: 2, name: 'CNC Machined Gears', price: '₹85/unit', category: 'Machinery', img: '/images/product_gears.png' },
  { id: 3, name: 'Automotive Shafts', price: '₹120/unit', category: 'Auto Parts', img: '/images/product_shafts.png' },
  { id: 4, name: 'Industrial Nylon Housing', price: '₹45/unit', category: 'Plastics', img: '/images/product_nylon.png' },
];

const orders = [
  { id: '#CR-99014', date: 'Mar 28, 2026', amount: '₹1,24,000', status: 'In Transit', statusIcon: <Truck size={14} />, color: 'text-primary bg-primary/10' },
  { id: '#CR-98502', date: 'Mar 15, 2026', amount: '₹82,000', status: 'Delivered', statusIcon: <CheckCircle2 size={14} />, color: 'text-primary bg-primary/10' },
  { id: '#CR-97801', date: 'Feb 28, 2026', amount: '₹45,600', status: 'Delivered', statusIcon: <CheckCircle2 size={14} />, color: 'text-primary bg-primary/10' },
];

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('browse');

  const sidebarItems = [
    { id: 'browse', icon: <ShoppingBag size={20} />, label: 'Browse Products' },
    { id: 'orders', icon: <PackageCheck size={20} />, label: 'My Orders' },
    { id: 'track', icon: <MapPin size={20} />, label: 'Track Order' },
    { id: 'reorder', icon: <RefreshCcw size={20} />, label: 'Quick Reorder' },
    { id: 'support', icon: <MessageSquare size={20} />, label: 'Help & Support' },
  ];

  return (
    <div className="min-h-screen bg-background flex">

      {/* Sidebar */}
      <div className="w-64 bg-secondary flex flex-col shrink-0 border-r border-white/10">
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <Link to="/" className="text-xl font-heading font-bold text-white tracking-wide">
            CLIENT<span className="text-primary">PORTAL</span>
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            {sidebarItems.map(item => (
              <button key={item.id} onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeTab === item.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
              >{item.icon} {item.label}</button>
            ))}
          </nav>
        </div>
        <div className="p-4 border-t border-border">
          <button onClick={() => navigate('/')} className="flex items-center gap-3 text-text-muted hover:text-red-500 transition-colors w-full px-3 py-2 text-sm rounded-xl hover:bg-red-50">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 shrink-0">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
            <input type="text" placeholder="Search products, orders..." className="input-light !pl-10 !py-2 text-sm" />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-text-muted hover:text-secondary p-2 rounded-lg hover:bg-gray-50">
              <ShoppingCart size={20} />
              <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 bg-primary rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 border-l border-border pl-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-secondary">Guest Client</p>
                <p className="text-xs text-text-muted">450 Loyalty Pts</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center !text-white font-bold text-sm">G</div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">

          {/* Browse Products */}
          {activeTab === 'browse' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-secondary mb-1">Parts Catalog</h1>
                <p className="text-sm text-text-muted">Order industrial-grade components direct from the manufacturer.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {products.map((prod, i) => (
                  <div key={prod.id} className="group">
                    <PerspectiveCard tiltMax={10} glareOpacity={0.1} delay={i * 0.05}>
                      <div className="card-light overflow-hidden h-full">
                        <div className="w-full h-40 overflow-hidden relative">
                          <img src={prod.img} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <span className="absolute top-2.5 right-2.5 badge-primary">{prod.category}</span>
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-secondary mb-1">{prod.name}</h3>
                          <p className="text-primary font-bold text-sm mb-3">{prod.price}</p>
                          <button className="w-full py-2 border border-border hover:border-primary text-text-secondary hover:text-primary rounded-xl transition-colors flex justify-center items-center gap-2 text-sm font-medium">
                            <ShoppingCart size={16} /> Add to Quote
                          </button>
                        </div>
                      </div>
                    </PerspectiveCard>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* My Orders */}
          {activeTab === 'orders' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h1 className="text-2xl font-bold text-secondary mb-6">Order History</h1>
              <PerspectiveCard tiltMax={2} glareOpacity={0.02} delay={0.1}>
                <div className="card-static overflow-hidden h-full">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="bg-gray-50 text-text-muted text-xs uppercase tracking-wider border-b border-border">
                        <th className="p-4">Order ID</th><th className="p-4">Date</th><th className="p-4">Amount</th><th className="p-4">Status</th><th className="p-4">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order, i) => (
                        <tr key={i} className="border-b border-border hover:bg-primary/5 transition-colors">
                          <td className="p-4 font-semibold text-secondary">{order.id}</td>
                          <td className="p-4 text-text-muted">{order.date}</td>
                          <td className="p-4 font-semibold text-secondary">{order.amount}</td>
                          <td className="p-4"><span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${order.color}`}>{order.statusIcon} {order.status}</span></td>
                          <td className="p-4"><button onClick={() => setActiveTab('track')} className="text-primary hover:underline flex items-center gap-1 text-xs font-medium">Track <ChevronRight size={14} /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </PerspectiveCard>
            </motion.div>
          )}

          {/* Track Order */}
          {activeTab === 'track' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl">
              <h1 className="text-2xl font-bold text-secondary mb-6">Track Order #CR-99014</h1>
              <PerspectiveCard tiltMax={3} glareOpacity={0.03} delay={0.1}>
                <div className="card-static p-6 h-full">
                  <div className="space-y-6">
                    {[
                      { step: 'Order Placed', date: 'Mar 22, 2026', done: true, icon: <Package size={18} /> },
                      { step: 'In Production', date: 'Mar 24, 2026', done: true, icon: <Clock size={18} /> },
                      { step: 'Quality Check', date: 'Mar 26, 2026', done: true, icon: <CheckCircle2 size={18} /> },
                      { step: 'Dispatched', date: 'Mar 28, 2026', done: true, icon: <Truck size={18} /> },
                      { step: 'Delivered', date: 'Expected: Apr 1', done: false, icon: <MapPin size={18} /> },
                    ].map((s, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${s.done ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-gray-100 text-text-muted'}`}>{s.icon}</div>
                          {i < 4 && <div className={`w-0.5 h-8 mt-1 ${s.done ? 'bg-primary' : 'bg-border'}`}></div>}
                        </div>
                        <div className="pt-2">
                          <p className={`font-semibold text-sm ${s.done ? 'text-secondary' : 'text-text-muted'}`}>{s.step}</p>
                          <p className="text-xs text-text-muted">{s.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </PerspectiveCard>
            </motion.div>
          )}

          {/* Support */}
          {activeTab === 'support' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl">
              <h1 className="text-2xl font-bold text-secondary mb-6">Help & Support</h1>
              <div className="card-static p-6">
                <p className="text-text-secondary mb-6">Having issues with an order? Contact our support team.</p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-primary rounded-xl group hover:shadow-lg transition-all duration-300">
                    <MessageSquare className="!text-white" size={20} />
                    <div>
                      <p className="font-semibold text-white text-sm">Live Chat</p>
                      <p className="text-xs text-white/70">Available Mon–Sat, 9 AM – 7 PM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-primary rounded-xl group hover:shadow-lg transition-all duration-300">
                    <Award className="!text-white" size={20} />
                    <div>
                      <p className="font-semibold text-white text-sm">Email Support</p>
                      <p className="text-xs text-white/70">support@industech.example.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Quick Reorder */}
          {activeTab === 'reorder' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h1 className="text-2xl font-bold text-secondary mb-6">Quick Reorder</h1>
              <p className="text-text-muted mb-6">Reorder from your previous purchases with one click.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {products.slice(0, 2).map((prod, idx) => (
                  <div key={prod.id} className="group">
                    <PerspectiveCard tiltMax={8} glareOpacity={0.08} delay={idx * 0.1}>
                      <div className="card-light p-4 flex items-center gap-4 h-full">
                        <img src={prod.img} alt={prod.name} className="w-16 h-16 rounded-xl object-cover" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-secondary text-sm">{prod.name}</h3>
                          <p className="text-primary font-bold text-sm">{prod.price}</p>
                        </div>
                        <button className="btn-primary text-xs !py-2 !px-4 shrink-0">Reorder</button>
                      </div>
                    </PerspectiveCard>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </main>
      </div>
    </div>
  );
};

export default CustomerDashboard;
