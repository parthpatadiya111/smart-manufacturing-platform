import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PerspectiveCard from '../components/ui/PerspectiveCard';
import {
  Factory, Zap, ShieldCheck, Thermometer, Layers,
  Wrench, Building2, Cpu, Gauge, CheckCircle2, ChevronRight
} from 'lucide-react';

const facilityStats = [
  { value: '50,000', unit: 'Sq Ft', label: 'Covered Plant Area', icon: <Building2 size={24} />, color: 'bg-primary !text-white' },
  { value: '40+', unit: 'Units', label: 'CNC / VMC Machines', icon: <Cpu size={24} />, color: 'bg-primary !text-white' },
  { value: '500 KVA', unit: '', label: 'Dedicated Power', icon: <Zap size={24} />, color: 'bg-primary !text-white' },
  { value: '3', unit: 'Shifts', label: '24×7 Production', icon: <Factory size={24} />, color: 'bg-primary !text-white' },
  { value: '15+', unit: 'Instr.', label: 'QA Lab Instruments', icon: <Gauge size={24} />, color: 'bg-primary !text-white' },
  { value: '250+', unit: 'Staff', label: 'Skilled Workforce', icon: <Wrench size={24} />, color: 'bg-primary !text-white' },
];
const departments = [
  {
    id: 'cnc', title: 'CNC Machining Bay', icon: <Cpu size={24} />, color: 'text-primary', borderColor: 'border-primary/20', image: '/images/product_gears.png',
    description: 'Equipped with the latest multi-axis CNC turning and milling centres for high-precision production.',
    points: ['22 CNC Turning Centres (2 & 3-axis)', '12 VMC — 3-axis & 4-axis', 'Tolerance: ±0.005mm', 'Real-time IoT machine monitoring']
  },
  {
    id: 'heat', title: 'Heat Treatment', icon: <Thermometer size={24} />, color: 'text-primary', borderColor: 'border-primary/20', image: '/images/product_shafts.png',
    description: 'Fully in-house heat treatment for zero outsourcing delays.',
    points: ['Pit-type carburizing furnaces', 'Induction hardening (5KW & 25KW)', 'Hardness: 30–64 HRC', 'Temperature control: ±5°C']
  },
  {
    id: 'surface', title: 'Surface Finishing', icon: <Layers size={24} />, color: 'text-primary', borderColor: 'border-primary/20', image: '/images/product_nylon.png',
    description: 'Multiple in-house surface treatments for protection and aesthetics.',
    points: ['Zinc & Nickel Electroplating', 'Powder Coating Booth', 'Shot Blasting', 'Mirror Polishing (Ra < 0.4μm)']
  },
  {
    id: 'qa', title: 'Quality Lab', icon: <ShieldCheck size={24} />, color: 'text-primary', borderColor: 'border-primary/20', image: '/images/quality_inspection.png',
    description: 'Air-conditioned metrology lab with advanced testing instruments.',
    points: ['Zeiss CMM (±0.002mm)', 'Hardness & Surface Roughness Testers', 'Ultrasonic Flaw Detector', 'All instruments NABL-traceable']
  },
];

const machineCategories = [
  {
    name: 'CNC / VMC Machining Center',
    machines: [
      ['01', 'CNC Turning Centre', 'Ace Micromatic / LMW', 'Dia: 500mm, L: 1500mm', '12'],
      ['02', 'CNC Turning Centre (HD)', 'Jyoti CNC / Mazak', 'Dia: 800mm, L: 2000mm', '10'],
      ['03', 'VMC (3/4-axis)', 'BFW / HAAS VF2', 'Table: 1000×500mm', '8'],
      ['04', 'VMC (5-Axis)', 'DMG Mori / Hurco', '5-axis simultaneous', '2'],
      ['05', 'CNC Grinding', 'Studer / LMW', 'Dia: 400mm, L: 1000mm', '4'],
    ]
  },
  {
    name: 'Fabrication & Secondary Ops',
    machines: [
      ['06', 'Laser Cutting', 'Trumpf / ByStar', '4KW Fiber, 3m×1.5m', '1'],
      ['07', 'Induction Hardening', 'EFD Induction', '5KW & 25KW', '2'],
      ['08', 'Powder Coating', 'In-house', '200°C oven', '1'],
      ['09', 'EOT Crane', 'Demag', '5T, 20m span', '2'],
      ['10', 'Vibratory Finishing', 'Rosler', '150L Capacity', '1'],
    ]
  },
  {
    name: 'Inspection & Metrology',
    machines: [
      ['11', 'CMM', 'Zeiss Contura G2', '±0.002mm accuracy', '1'],
      ['12', 'Digital Height Gauge', 'Mitutoyo', '0-600mm range', '2'],
      ['13', 'Surface Roughness Tester', 'Taylor Hobson', 'Ra, Rz measurement', '1'],
      ['14', 'Profile Projector', 'Nikon', 'V-12B Series', '1'],
    ]
  }
];

const Infrastructure = () => {
  const [activeTab, setActiveTab] = useState('cnc');
  const activeDept = departments.find(d => d.id === activeTab);

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Header */}
      <section className="bg-white py-16 px-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">Our Facility</p>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary">World-Class <span className="text-accent">Infrastructure</span></h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            A state-of-the-art manufacturing ecosystem designed for precision, scale, and uncompromising quality.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Facility Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {facilityStats.map((s, i) => (
            <div key={i} className="group h-full">
              <PerspectiveCard tiltMax={15} glareOpacity={0.1} delay={i * 0.07} className="h-full">
                <div className="card-light p-5 text-center h-full flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mx-auto mb-3 shadow-md group-hover:scale-110 transition-all duration-300">
                    {React.cloneElement(s.icon, { className: '!text-white', size: 24 })}
                  </div>
                  <p className="text-xl font-bold text-industrial-orange">{s.value}</p>
                  {s.unit && <p className="text-xs text-text-muted font-bold">{s.unit}</p>}
                  <p className="text-text-muted text-[10px] uppercase tracking-wider font-bold mt-1">{s.label}</p>
                </div>
              </PerspectiveCard>
            </div>
          ))}
        </div>

        {/* Department Tabs */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-secondary text-center mb-8 font-heading">
            Explore Our <span className="text-gradient-orange">Departments</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {departments.map(dept => (
              <button key={dept.id} onClick={() => setActiveTab(dept.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-200 ${activeTab === dept.id ? 'bg-primary text-white border-primary' : 'bg-white text-text-secondary border-border hover:border-primary hover:text-primary'
                  }`}
              >
                {dept.title}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeDept && (
              <motion.div key={activeTab} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.25 }}
                className={`card-static overflow-hidden border-none shadow-xl`}
              >
                <div className="grid md:grid-cols-2">
                  <div className="h-64 md:h-auto overflow-hidden">
                    <img src={activeDept.image} alt={activeDept.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-primary">{activeDept.icon}</div>
                      <h3 className="text-xl font-bold text-secondary">{activeDept.title}</h3>
                    </div>
                    <p className="text-text-secondary mb-5 text-sm leading-relaxed">{activeDept.description}</p>
                    <ul className="space-y-2">
                      {activeDept.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                          <ChevronRight size={14} className="text-primary shrink-0 mt-0.5" />{pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Facility Images */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-secondary text-center mb-8 font-heading">
            Our <span className="text-gradient-orange">Facility</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {['/images/factory_interior.png', '/images/product_gears.png', '/images/quality_inspection.png', '/images/product_pipes.png', '/images/product_shafts.png', '/images/product_nylon.png'].map((img, i) => (
              <div key={i} className="group h-full">
                <PerspectiveCard tiltMax={8} glareOpacity={0.2} delay={i * 0.08} className="h-full">
                  <div className="rounded-2xl overflow-hidden cursor-pointer h-full aspect-video border border-border shadow-lg">
                    <img src={img} alt={`Facility ${i + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>
        </div>

        {/* Machine List Table */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-secondary text-center mb-8 font-heading">Complete <span className="text-gradient-orange">Machine List</span></h2>
          <div className="space-y-12">
            {machineCategories.map((cat, ci) => (
              <div key={ci} className="bg-white rounded-2xl border border-border shadow-sm p-0 overflow-hidden mb-12">
                <div className="bg-secondary text-white px-6 py-4 font-bold tracking-wide uppercase text-sm border-l-4 border-primary">
                  {cat.name}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead>
                      <tr className="bg-gray-50 border-b border-border">
                        <th className="px-6 py-4 font-bold text-secondary">#</th>
                        <th className="px-6 py-4 font-bold text-secondary">Machine Type</th>
                        <th className="px-6 py-4 font-bold text-secondary">Make / Model</th>
                        <th className="px-6 py-4 font-bold text-secondary">Specifications</th>
                        <th className="px-6 py-4 font-bold text-secondary text-center">Qty</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {cat.machines.map((row, ri) => (
                        <tr key={ri} className="transition-colors group bg-white">
                          <td className="px-6 py-4 font-medium text-text-muted">{row[0]}</td>
                          <td className="px-6 py-4 font-bold text-secondary transition-colors">{row[1]}</td>
                          <td className="px-6 py-4 text-text-secondary">{row[2]}</td>
                          <td className="px-6 py-4 text-text-muted italic">{row[3]}</td>
                          <td className="px-6 py-4 text-center font-bold text-secondary">{row[4]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Facility Map & Supporting Infrastructure */}
        {/* Facility Map & Supporting Infrastructure */}
        <div className="grid md:grid-cols-2 gap-10 mb-20 text-white">
          <PerspectiveCard tiltMax={5} glareOpacity={0.05}>
            <div className="bg-secondary rounded-3xl p-8 md:p-10 h-full flex flex-col justify-center border border-white/10 shadow-2xl relative overflow-hidden group/facility">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.05),transparent)]"></div>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 relative z-10 font-heading italic !text-white text-3d-text">
                <Building2 className="text-primary" /> Facility <span className="!text-white border-b-2 border-primary">Layout</span>
              </h2>
              <div className="space-y-4 relative z-10">
                {[
                  { zone: 'ZONE A', area: 'Main CNC Shop Floor', desc: 'Heavy turning and milling operations.' },
                  { zone: 'ZONE B', area: 'VMC & 5-Axis Bay', desc: 'High-precision complex machining.' },
                  { zone: 'ZONE C', area: 'Fabrication & Welding', desc: 'Laser cutting and structural assemblies.' },
                  { zone: 'ZONE D', area: 'Quality Lab & Raw Material', desc: 'Inspection and inventory management.' },
                ].map((z, i) => (
                  <div key={i} className="flex gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-primary hover:bg-white/10 transition-all duration-300 group/zone">
                    <div className="w-14 h-14 shrink-0 rounded-xl bg-primary border border-white/10 text-white flex flex-col items-center justify-center group-hover/zone:scale-110 transition-transform shadow-md">
                      <span className="text-[10px] font-bold text-white/70 leading-none">ZONE</span>
                      <span className="text-lg font-bold !text-white leading-none mt-1">{z.zone.split(' ')[1]}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base group-hover:text-primary transition-colors">{z.area}</h4>
                      <p className="text-xs text-white/60 mt-1 leading-relaxed">{z.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </PerspectiveCard>

          <PerspectiveCard tiltMax={5} glareOpacity={0.05}>
            <div className="bg-secondary rounded-3xl p-8 md:p-10 h-full flex flex-col justify-center border border-white/10 shadow-2xl relative overflow-hidden group/utilities">
              <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.05),transparent)]"></div>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 relative z-10 font-heading italic !text-white text-3d-text">
                <Wrench className="text-primary" /> Maintenance & <span className="!text-white border-b-2 border-primary">Utilities</span>
              </h2>
              <p className="text-white/70 text-sm leading-relaxed mb-8 relative z-10">
                Our facility is supported by a dedicated maintenance workshop and rigorous power infrastructure ensuring 100% uptime for production lines.
              </p>
              <div className="grid grid-cols-2 gap-4 relative z-10">
                {[
                  { val: '500 KVA', label: 'Transformer Capacity' },
                  { val: '250 KVA', label: 'Silent DG Backup' },
                  { val: '10 Bar', label: 'Compressed Air' },
                  { val: '24/7', label: 'Preventive Maint.' },
                ].map((u, i) => (
                  <div key={i} className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-primary/30 hover:bg-white/10 transition-all">
                    <p className="text-2xl font-bold text-gradient-orange mb-1">{u.val}</p>
                    <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest leading-none">{u.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex items-center gap-6 text-xs relative z-10">
                <div className="flex items-center gap-2 text-white/80 font-bold group/item hover:text-primary transition-colors cursor-default">
                  <CheckCircle2 size={16} className="text-primary" /> RO Water Treatment
                </div>
                <div className="flex items-center gap-2 text-white/80 font-bold group/item hover:text-primary transition-colors cursor-default">
                  <CheckCircle2 size={16} className="text-primary" /> ERP Asset Tracking
                </div>
              </div>
            </div>
          </PerspectiveCard>
        </div>

      </div>
    </div>
  );
};

export default Infrastructure;
