import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Search, Plus, Edit2, Trash2, AlertTriangle, CheckCircle2, X, Save } from 'lucide-react';
import { Link } from 'react-router-dom';
import PerspectiveCard from '../../components/ui/PerspectiveCard';

const initialStock = [
  { id: '1', name: 'Seamless Steel Pipes', category: 'Steel', stock: 840, minStock: 200, price: 240, status: 'ok' },
  { id: '2', name: 'CNC Machined Gears', category: 'Machinery', stock: 120, minStock: 150, price: 85, status: 'low' },
  { id: '3', name: 'Nylon Housing', category: 'Plastics', stock: 2400, minStock: 500, price: 45, status: 'ok' },
  { id: '4', name: 'Automotive Shafts', category: 'Automotive', stock: 0, minStock: 100, price: 120, status: 'critical' },
  { id: '5', name: 'Flanges & Couplings', category: 'Machinery', stock: 350, minStock: 50, price: 95, status: 'ok' },
  { id: '6', name: 'Sheet Metal Parts', category: 'Sheet Metal', stock: 12, minStock: 30, price: 180, status: 'low' },
];

const StockManagement = () => {
  const [items, setItems] = useState(initialStock);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = items
    .filter(i => filter === 'all' || i.status === filter)
    .filter(i => !searchQuery || i.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const getStatusBadge = (status) => {
    switch (status) {
      case 'critical': return <span className="badge-danger">Out of Stock</span>;
      case 'low': return <span className="badge-warning">Low Stock</span>;
      default: return <span className="badge-primary font-semibold">In Stock</span>;
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-secondary">Stock Management</h1>
            <p className="text-sm text-text-muted">Monitor inventory levels and manage stock alerts</p>
          </div>
          <div className="flex gap-3">
            <Link to="/admin/dashboard" className="btn-outline text-sm !py-2">← Back to Dashboard</Link>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Products', value: items.length, color: 'text-primary bg-white' },
            { label: 'In Stock', value: items.filter(i => i.status === 'ok').length, color: 'text-primary bg-white' },
            { label: 'Low Stock', value: items.filter(i => i.status === 'low').length, color: 'text-primary bg-white' },
            { label: 'Out of Stock', value: items.filter(i => i.status === 'critical').length, color: 'text-red-500 bg-white' },
          ].map((card, i) => (
            <div key={i} className="group">
              <PerspectiveCard tiltMax={10} glareOpacity={0.1} delay={i * 0.1}>
                <div className="card-light p-6 text-center h-full flex flex-col justify-center">
                  <p className={`text-4xl font-bold mb-1 ${card.color.split(' ')[0]}`}>{card.value}</p>
                  <p className="text-xs text-text-muted font-bold uppercase tracking-wider">{card.label}</p>
                </div>
              </PerspectiveCard>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
            <input type="text" placeholder="Search products..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="input-light !pl-10 !py-2 text-sm" />
          </div>
          <div className="flex gap-2">
            {[['all', 'All'], ['ok', 'In Stock'], ['low', 'Low'], ['critical', 'Critical']].map(([key, label]) => (
              <button key={key} onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${filter === key ? 'bg-primary text-white border-primary' : 'bg-white border-border text-text-secondary hover:border-primary'}`}
              >{label}</button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="card-static overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 text-text-muted text-xs uppercase tracking-wider border-b border-border">
                  <th className="p-4">Product</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Current Stock</th>
                  <th className="p-4">Min. Stock</th>
                  <th className="p-4">Price (₹)</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item, i) => (
                  <tr key={item.id} className="border-b border-border hover:bg-primary/5 transition-colors">
                    <td className="p-4 font-semibold text-secondary">{item.name}</td>
                    <td className="p-4 text-text-muted">{item.category}</td>
                    <td className="p-4 font-semibold text-secondary">{item.stock}</td>
                    <td className="p-4 text-text-muted">{item.minStock}</td>
                    <td className="p-4 text-secondary">₹{item.price}</td>
                    <td className="p-4">{getStatusBadge(item.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockManagement;
