import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Package, TrendingUp, ShoppingCart, Users, LogOut, Search, Bell,
  CheckCircle2, Clock, AlertTriangle, ChevronRight, Eye
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import PerspectiveCard from '../../components/ui/PerspectiveCard';

const vendorOrders = [
  { id: 'PO-4401', product: 'Steel Pipes ×200', amount: '₹48,000', status: 'Active', color: 'text-primary bg-primary/10', date: 'Mar 28, 2026' },
  { id: 'PO-4402', product: 'CNC Gears ×100', amount: '₹8,500', status: 'Completed', color: 'text-primary bg-primary/10', date: 'Mar 20, 2026' },
  { id: 'PO-4403', product: 'Nylon Housing ×500', amount: '₹22,500', status: 'Pending', color: 'text-primary bg-primary/10', date: 'Mar 15, 2026' },
];

const VendorDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { title: 'Active Orders', value: '12', icon: <ShoppingCart size={22} />, color: 'bg-primary !text-white' },
    { title: 'Revenue (MTD)', value: '₹4.8L', icon: <TrendingUp size={22} />, color: 'bg-primary !text-white' },
    { title: 'Products Listed', value: '24', icon: <Package size={22} />, color: 'bg-primary !text-white' },
    { title: 'Pending Payments', value: '3', icon: <AlertTriangle size={22} />, color: 'text-red-500 bg-red-50' },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div className="w-64 bg-secondary flex flex-col shrink-0 border-r border-white/10">
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <Link to="/" className="text-xl font-heading font-bold text-white tracking-wide">
            VENDOR<span className="text-primary">HUB</span>
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            {[
              { id: 'overview', icon: <TrendingUp size={20} />, label: 'Overview' },
              { id: 'orders', icon: <ShoppingCart size={20} />, label: 'Purchase Orders' },
              { id: 'products', icon: <Package size={20} />, label: 'My Products' },
              { id: 'payments', icon: <CheckCircle2 size={20} />, label: 'Payments' },
            ].map(item => (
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
            <input type="text" placeholder="Search orders..." className="input-light !pl-10 !py-2 text-sm" />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-text-muted hover:text-secondary p-2 rounded-lg hover:bg-gray-50">
              <Bell size={20} />
              <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 bg-primary rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 border-l border-border pl-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-secondary">ABC Materials</p>
                <p className="text-xs text-text-muted">Vendor Partner</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center !text-white font-bold text-sm">V</div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-secondary mb-1">Vendor Dashboard</h1>
            <p className="text-sm text-text-muted">Manage your orders, products, and payments.</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="group">
                <PerspectiveCard tiltMax={10} glareOpacity={0.1} delay={idx * 0.08}>
                  <div className="card-light p-5 h-full">
                    <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>{stat.icon}</div>
                    <p className="text-sm text-text-muted">{stat.title}</p>
                    <p className="text-2xl font-bold text-secondary">{stat.value}</p>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>

          {/* Orders Table */}
          <PerspectiveCard tiltMax={3} glareOpacity={0.02} delay={0.4}>
            <div className="card-light overflow-hidden h-full">
              <div className="p-5 border-b border-border">
                <h3 className="text-base font-bold text-secondary">Recent Purchase Orders</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-gray-50 text-text-muted text-xs uppercase tracking-wider border-b border-border">
                      <th className="p-4">PO Number</th><th className="p-4">Product</th><th className="p-4">Amount</th><th className="p-4">Status</th><th className="p-4">Date</th><th className="p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vendorOrders.map((order, i) => (
                      <tr key={i} className="border-b border-border hover:bg-primary/5 transition-colors">
                        <td className="p-4 font-semibold text-secondary">{order.id}</td>
                        <td className="p-4 text-text-secondary">{order.product}</td>
                        <td className="p-4 font-semibold text-secondary">{order.amount}</td>
                        <td className="p-4"><span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${order.color}`}>{order.status}</span></td>
                        <td className="p-4 text-text-muted text-xs">{order.date}</td>
                        <td className="p-4"><button className="text-primary hover:underline text-xs font-medium flex items-center gap-1"><Eye size={14} /> View</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </PerspectiveCard>
        </main>
      </div>
    </div>
  );
};

export default VendorDashboard;
