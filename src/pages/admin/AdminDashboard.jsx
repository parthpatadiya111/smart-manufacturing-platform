import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Package, Users, ShoppingCart, DollarSign, Activity,
  LogOut, Bell, Search, AlertTriangle, TrendingUp, Factory, Eye
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import PerspectiveCard from '../../components/ui/PerspectiveCard';

const recentOrders = [
  { id: 'ORD-9901', customer: 'Patel Engineering', items: 'Steel Pipes ×100', amount: '₹24,000', status: 'In Transit', statusColor: 'badge-warning', date: 'Mar 28, 2026' },
  { id: 'ORD-9902', customer: 'Gujarat Textile Co.', items: 'CNC Gears ×50', amount: '₹4,250', status: 'Pending', statusColor: 'badge-danger', date: 'Mar 27, 2026' },
  { id: 'ORD-9903', customer: 'Ahmedabad Auto', items: 'Shafts ×25', amount: '₹3,000', status: 'Delivered', statusColor: 'badge-accent', date: 'Mar 25, 2026' },
  { id: 'ORD-9904', customer: 'Rajkot Fabrication', items: 'Flanges ×200', amount: '₹18,500', status: 'In Production', statusColor: 'badge-primary', date: 'Mar 24, 2026' },
  { id: 'ORD-9905', customer: 'Baroda Heavy Engg.', items: 'Sprockets ×30', amount: '₹6,200', status: 'Delivered', statusColor: 'badge-accent', date: 'Mar 22, 2026' },
];

const lowStockItems = [
  { name: 'CNC Machined Gears', stock: 120, minStock: 150, critical: true },
  { name: 'Automotive Shafts', stock: 0, minStock: 100, critical: true },
  { name: 'Coolant Fluid 5L', stock: 8, minStock: 20, critical: true },
  { name: 'Router Bits 4mm', stock: 5, minStock: 15, critical: true },
  { name: 'Nylon Housing', stock: 2400, minStock: 500, critical: false },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { title: 'Total Revenue', value: '₹24.5L', change: '+14%', positive: true, icon: <DollarSign size={22} />, color: 'bg-primary !text-white' },
    { title: 'Active Orders', value: '142', change: '+5%', positive: true, icon: <ShoppingCart size={22} />, color: 'bg-primary !text-white' },
    { title: 'Active Production', value: '38', change: '+8%', positive: true, icon: <Factory size={22} />, color: 'bg-primary !text-white' },
    { title: 'Low Stock Alerts', value: '4', change: '-2', positive: false, icon: <AlertTriangle size={22} />, color: 'text-red-500 bg-red-50' },
  ];

  const sidebarItems = [
    { id: 'overview', icon: <LayoutDashboard size={20} />, label: 'Overview' },
    { id: 'orders', icon: <ShoppingCart size={20} />, label: 'Total Orders' },
    { id: 'vendors', icon: <Factory size={20} />, label: 'Total Vendors' },
    { id: 'customers', icon: <Users size={20} />, label: 'Total Customers' },
    { id: 'stock', icon: <Package size={20} />, label: 'Stock Alerts' },
    { id: 'finance', icon: <TrendingUp size={20} />, label: 'Revenue Graph' },
  ];

  return (
    <div className="min-h-screen bg-background flex">

      {/* Sidebar */}
      <div className="w-64 bg-secondary flex flex-col shrink-0 border-r border-white/10">
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <Link to="/" className="text-xl font-heading font-bold text-white tracking-wide">
            INDUS<span className="text-primary">ADMIN</span>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            {sidebarItems.map(item => (
              <button key={item.id} onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeTab === item.id
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-border">
          <button onClick={() => navigate('/')}
            className="flex items-center gap-3 text-text-muted hover:text-red-500 transition-colors w-full px-3 py-2 text-sm font-medium rounded-xl hover:bg-red-50"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top Header */}
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
              <input type="text" placeholder="Search orders, products..." className="input-light !pl-10 !py-2 text-sm" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-text-muted hover:text-secondary transition-colors p-2 rounded-lg hover:bg-gray-50">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 border-l border-border pl-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-secondary">Admin User</p>
                <p className="text-xs text-text-muted">System Admin</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center !text-white font-bold text-sm">A</div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-auto p-6">

          <div className="mb-6 flex justify-between items-end">
            <div>
              <h1 className="text-2xl font-bold text-secondary mb-1">Dashboard Overview</h1>
              <p className="text-sm text-text-muted">Welcome back! Here's what's happening today.</p>
            </div>
            <button className="btn-primary text-sm flex items-center gap-2">
              <Activity size={16} /> Refresh Data
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="group">
                <PerspectiveCard tiltMax={10} glareOpacity={0.1} delay={idx * 0.08}>
                  <div className="card-light p-5 h-full">
                    <div className="flex justify-between items-start mb-3">
                      <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>{stat.icon}</div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.positive ? 'bg-primary/10 text-primary' : 'bg-red-50 text-red-600'}`}>
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-sm text-text-muted mb-0.5">{stat.title}</p>
                    <p className="text-2xl font-bold text-secondary">{stat.value}</p>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Revenue Chart */}
            <PerspectiveCard tiltMax={5} glareOpacity={0.05} delay={0.3} className="lg:col-span-2">
              <div className="card-light p-6 h-full">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-base font-bold text-secondary flex items-center gap-2"><TrendingUp className="text-primary" size={18} /> Revenue Analytics</h3>
                  <span className="text-xs text-text-muted">Last 12 months</span>
                </div>
                <div className="h-56 flex items-end gap-2 border-b border-l border-border px-2 pb-2 relative">
                  {[30, 50, 40, 60, 45, 70, 65, 80, 75, 90, 85, 100].map((h, i) => (
                    <div key={i} className="flex-1 bg-gradient-to-t from-primary to-orange-400 rounded-t-md hover:opacity-80 transition-opacity cursor-pointer group relative" style={{ height: `${h}%` }}>
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-secondary text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap shadow-lg">₹{h}k</div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-3 text-xs text-text-muted px-2">
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => <span key={m}>{m}</span>)}
                </div>
              </div>
            </PerspectiveCard>

            {/* Low Stock Alerts */}
            <PerspectiveCard tiltMax={5} glareOpacity={0.05} delay={0.4}>
              <div className="card-light p-6 h-full">
                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-base font-bold text-secondary flex items-center gap-2"><AlertTriangle className="text-red-500" size={18} /> Low Stock Alerts</h3>
                  <Link to="/admin/stock" className="text-xs text-primary hover:underline font-medium">View All</Link>
                </div>
                <div className="space-y-3">
                  {lowStockItems.map((item, idx) => (
                    <div key={idx} className={`p-3 rounded-xl border text-sm ${item.critical ? 'border-red-200 bg-red-50/50' : 'border-border bg-gray-50/50'}`}>
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-semibold text-secondary text-sm">{item.name}</h4>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.critical ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-text-muted'}`}>
                          {item.stock} units
                        </span>
                      </div>
                      {item.critical && <p className="text-xs text-red-500 font-medium">Below minimum ({item.minStock})</p>}
                    </div>
                  ))}
                </div>
              </div>
            </PerspectiveCard>
          </div>

          {/* Recent Orders Table */}
          <PerspectiveCard tiltMax={3} glareOpacity={0.02} delay={0.5}>
            <div className="card-light mt-6 overflow-hidden h-full">
              <div className="p-5 border-b border-border flex justify-between items-center">
                <h3 className="text-base font-bold text-secondary">Recent Orders</h3>
                <button className="text-xs text-primary hover:underline font-medium">View All Orders</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-gray-50 text-text-muted text-xs uppercase tracking-wider border-b border-border">
                      <th className="p-4">Order ID</th>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Items</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Date</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order, i) => (
                      <tr key={i} className="border-b border-border hover:bg-primary/5 transition-colors">
                        <td className="p-4 font-semibold text-secondary">{order.id}</td>
                        <td className="p-4 text-text-secondary">{order.customer}</td>
                        <td className="p-4 text-text-muted">{order.items}</td>
                        <td className="p-4 font-semibold text-secondary">{order.amount}</td>
                        <td className="p-4"><span className={order.statusColor}>{order.status}</span></td>
                        <td className="p-4 text-text-muted text-xs">{order.date}</td>
                        <td className="p-4"><button className="text-primary hover:underline flex items-center gap-1 text-xs font-medium"><Eye size={14} /> View</button></td>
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

export default AdminDashboard;
