import React, { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PerspectiveCard from '../components/ui/PerspectiveCard';
import { Search, ChevronRight, Settings, Layers, Loader, Plus, Trash2, Edit2, X, Save, Eye, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, PresentationControls, Float } from "@react-three/drei";

const categories = ['All', 'Steel', 'Machinery', 'Plastics', 'Automotive', 'Sheet Metal', 'Aerospace', 'Medical', 'Renewable'];

const materials = {
  Titanium: { color: '#a0b0c0', metalness: 0.9, roughness: 0.2, envMapIntensity: 1 },
  'Carbon Fiber': { color: '#1a1a1a', metalness: 0.8, roughness: 0.6, envMapIntensity: 0.5 },
  'Neon Acrylic': { color: '#F97316', metalness: 0.1, roughness: 0.1, envMapIntensity: 2, transmission: 0.9, thickness: 1 },
  'Gold Plated': { color: '#FFD700', metalness: 1, roughness: 0.1, envMapIntensity: 1.5 }
};

const defaultProducts = [
  { id: '1', name: 'Seamless Steel Pipes', category: 'Steel', image: '/images/product_pipes.png', desc: 'Hot-rolled and cold-drawn seamless steel pipes for high-pressure fluid and gas transport.', specs: ['Grade: SS304 / SS316 / MS', 'OD: 15mm – 600mm', 'Wall: 2mm – 25mm', 'MOQ: 500 Kg', 'Lead Time: 7–10 Days'] },
  { id: '2', name: 'CNC Machined Spur Gears', category: 'Machinery', image: '/images/product_gears.png', desc: 'Custom-engineered spur and helical gears for gearboxes, pumps, and textile looms.', specs: ['Material: EN8 / EN36 / SS420', 'Module: 1 to 12', 'Tolerance: IT6 / IT7', 'MOQ: 10 Pcs', 'Lead Time: 5–8 Days'] },
  { id: '3', name: 'Injection Moulded Nylon Housing', category: 'Plastics', image: '/images/product_nylon.png', desc: 'High-strength Nylon 66 housings for motor terminals, switchgear enclosures.', specs: ['Material: PA66', 'Heat Deflection: 200°C', 'Tensile: 85 MPa', 'MOQ: 100 Pcs', 'Lead Time: 10–14 Days'] },
  { id: '4', name: 'Transmission Shafts', category: 'Automotive', image: '/images/product_shafts.png', desc: 'Forged and CNC-turned transmission shafts for automotive gearboxes.', specs: ['Material: EN19 / 42CrMo4', 'Dia: 20mm – 200mm', 'Surface: Induction Hardened', 'MOQ: 25 Pcs', 'Lead Time: 8–12 Days'] },
  { id: '5', name: 'MS Hollow Sections', category: 'Steel', image: '/images/factory_interior.png', desc: 'Hot-formed mild steel square and rectangular hollow sections for structural fabrication.', specs: ['Grade: IS 4923', 'Size: 20×20 to 300×300mm', 'Thickness: 1.6–12.5mm', 'MOQ: 1 MT', 'Lead Time: 3–5 Days'] },
  { id: '6', name: 'Flanges & Couplings', category: 'Machinery', image: '/images/quality_inspection.png', desc: 'Forged and machined slip-on, weld-neck, and blind flanges to ANSI / DIN standards.', specs: ['Material: A105 / SS304', 'Size: ½" to 24" NB', 'Rating: 150# to 2500#', 'MOQ: 10 Pcs', 'Lead Time: 5–7 Days'] },
  { id: '7', name: 'Laser Cut Sheet Metal Parts', category: 'Sheet Metal', image: '/images/product_gears.png', desc: 'Precision laser-cut and CNC-bent sheet metal components for panels and enclosures.', specs: ['Material: MS / SS / Aluminium', 'Thickness: 0.8–20mm', 'Tolerance: ±0.1mm', 'MOQ: 10 Pcs', 'Lead Time: 5–8 Days'] },
  { id: '8', name: 'Tractor PTO Shafts', category: 'Automotive', image: '/images/product_shafts.png', desc: 'Heavy-duty Power Take-Off shafts for agricultural tractors and implements.', specs: ['Material: EN24 / 20MnCr5', 'Spline: SAE 6B', 'Hardened: 58–62 HRC', 'MOQ: 20 Pcs', 'Lead Time: 10–15 Days'] },
  { id: '9', name: 'PP / HDPE Moulded Components', category: 'Plastics', image: '/images/product_nylon.png', desc: 'Structural plastic injection moulded parts using PP, HDPE, and ABS.', specs: ['Material: PP / HDPE / ABS', 'Max Shot: 5 Kg', 'RAL colour matching', 'MOQ: 500 Pcs', 'Lead Time: 14–21 Days'] },
  { id: '10', name: 'Industrial Fasteners', category: 'Steel', image: '/images/product_pipes.png', desc: 'High-tensile bolts, nuts, studs, and anchor fasteners for structural applications.', specs: ['Grade: 8.8 / 10.9 / A2-70', 'Size: M6 to M100', 'Standard: DIN 933', 'MOQ: 50 Pcs', 'Lead Time: 3–5 Days'] },
  { id: '11', name: 'Conveyor Drive Sprockets', category: 'Machinery', image: '/images/product_gears.png', desc: 'Precision machined sprockets for roller chain conveyors.', specs: ['Material: C45 / SS', 'Pitch: 3/8" to 2"', 'Teeth: 8T to 120T', 'MOQ: 5 Pcs', 'Lead Time: 5–7 Days'] },
  { id: '12', name: 'Machine Structural Frames', category: 'Sheet Metal', image: '/images/factory_interior.png', desc: 'Welded and fabricated structural frames and support structures.', specs: ['Material: MS / SS / Al 6061', 'Load: Upto 5 Tonnes', 'Finish: PU / Powder Coat', 'MOQ: 1 Pc', 'Lead Time: 7–14 Days'] },
  { id: '13', name: 'Turbine Blade Blanks', category: 'Aerospace', image: '/images/product_gears.png', desc: 'Precision forged and rough-machined turbine blade blanks for aero-engines.', specs: ['Material: Inconel 718', 'Tolerance: ±0.05mm', 'Hardness: 36–40 HRC', 'MOQ: 5 Pcs', 'Lead Time: 21–30 Days'] },
  { id: '14', name: 'Landing Gear Bushings', category: 'Aerospace', image: '/images/product_shafts.png', desc: 'High-strength bronze and titanium bushings for aircraft landing gear assemblies.', specs: ['Material: Bronze / Ti-6Al-4V', 'Surface: Silver Plated', 'Precision: h6 / H7', 'MOQ: 10 Pcs', 'Lead Time: 15–20 Days'] },
  { id: '15', name: 'Orthopedic Titanium Implants', category: 'Medical', image: '/images/quality_inspection.png', desc: 'Medical-grade titanium bone screws and plates with bio-compatible finishing.', specs: ['Material: Titanium Gr 5 ELI', 'Cleanroom: ISO Class 7', 'Certification: ISO 13485', 'MOQ: 50 Pcs', 'Lead Time: 12–18 Days'] },
  { id: '16', name: 'Surgical Instrument Handles', category: 'Medical', image: '/images/product_nylon.png', desc: 'CNC-turned and knurled stainless steel handles for surgical tools.', specs: ['Material: SS 316LVM / 420', 'Finish: Passivated', 'Anti-microbial coating', 'MOQ: 100 Pcs', 'Lead Time: 10–14 Days'] },
  { id: '17', name: 'Solar Tracker Drive Shafts', category: 'Renewable', image: '/images/product_pipes.png', desc: 'Torque tubes and drive shafts for heavy-duty solar tracking systems.', specs: ['Material: Galv. Steel', 'Length: Upto 12 Meters', 'Resistance: C5-M High', 'MOQ: 20 Pcs', 'Lead Time: 10–15 Days'] },
  { id: '18', name: 'Wind Turbine Flanges', category: 'Renewable', image: '/images/factory_interior.png', desc: 'Large diameter forged flanges for wind turbine tower sections.', specs: ['Material: S355NL / 42CrMo4', 'Outer Dia: Upto 4 Meters', 'Weight: Upto 3 Tonnes', 'MOQ: 2 Pcs', 'Lead Time: 30–45 Days'] },
  { id: '19', name: 'Precision Collets', category: 'Machinery', image: '/images/product_gears.png', desc: 'ER and 5C precision collets for high-speed CNC machine spindles.', specs: ['Material: Spring Steel', 'Runout: < 0.005mm', 'Hardened: 52–56 HRC', 'MOQ: 5 Pcs', 'Lead Time: 5–7 Days'] },
  { id: '20', name: 'Automotive Manifolds', category: 'Automotive', image: '/images/quality_inspection.png', desc: 'Aluminium die-cast and machined intake manifolds for IC engines.', specs: ['Material: AlSi9Cu3', 'Leak Test: 10 bar helium', 'Surface: Shot Blasted', 'MOQ: 200 Pcs', 'Lead Time: 14–21 Days'] },
  { id: '21', name: 'Electrical Stamping Laminations', category: 'Renewable', image: '/images/product_gears.png', desc: 'CRNGO steel laminations for electric vehicle motors and generators.', specs: ['Material: M400-50A', 'Sheet: 0.35mm / 0.5mm', 'Stacking: Automatic', 'MOQ: 500 Sets', 'Lead Time: 12–18 Days'] },
  { id: '22', name: 'Hydraulic Piston Rods', category: 'Machinery', image: '/images/product_shafts.png', desc: 'Hard chrome plated and ground piston rods for hydraulic cylinders.', specs: ['Material: EN8D / CK45', 'Chrome: 25–40 Microns', 'Straightness: 0.1/1000mm', 'MOQ: 10 Pcs', 'Lead Time: 8–12 Days'] },
  { id: '23', name: 'U-Bolts & Clamps', category: 'Automotive', image: '/images/product_pipes.png', desc: 'Heavy-duty suspension U-bolts and axle clamps for commercial vehicles.', specs: ['Material: SAE 1541 / 4140', 'Finish: Phosphated', 'Strength: Grade 10.9', 'MOQ: 50 Pcs', 'Lead Time: 5–8 Days'] },
  { id: '24', name: 'Aluminum Enclosures', category: 'Sheet Metal', image: '/images/factory_interior.png', desc: 'Extruded and CNC-milled aluminum enclosures for electronics.', specs: ['Material: Al 6063-T6', 'IP Rating: IP67', 'Finish: Anodized Black', 'MOQ: 50 Pcs', 'Lead Time: 7–12 Days'] },
];

// Simple Error Boundary for 3D Canvas
class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error("Canvas Error:", error, errorInfo); }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full bg-gray-100 text-text-muted p-6 text-center">
          <Settings size={40} className="mb-4 opacity-20" />
          <p className="text-sm font-medium">3D Viewer temporarily unavailable</p>
          <p className="text-xs mt-1">Please refresh or try a different browser</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeMaterial, setActiveMaterial] = useState('Titanium');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({ name: '', category: 'Steel', image: '', desc: '', specs: '' });

  useEffect(() => {
    setProducts(defaultProducts);
    localStorage.setItem('manufacturing_products', JSON.stringify(defaultProducts));
    setLoading(false);
  }, []);

  const saveProducts = (newProducts) => { setProducts(newProducts); localStorage.setItem('manufacturing_products', JSON.stringify(newProducts)); };
  const handleDelete = (id) => { if (!window.confirm("Delete this product?")) return; saveProducts(products.filter(p => p.id !== id)); };
  const handleEdit = (product) => { setEditingProduct(product); setFormData({ name: product.name, category: product.category, image: product.image, desc: product.desc, specs: product.specs.join(', ') }); setShowModal(true); };
  const handleAdd = () => { setEditingProduct(null); setFormData({ name: '', category: 'Steel', image: '', desc: '', specs: '' }); setShowModal(true); };
  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...formData, specs: formData.specs.split(',').map(s => s.trim()).filter(s => s) };
    if (editingProduct) { saveProducts(products.map(p => p.id === editingProduct.id ? { ...p, ...payload } : p)); }
    else { payload.id = Date.now().toString(); saveProducts([payload, ...products]); }
    setShowModal(false);
  };

  const filteredProducts = products
    .filter(p => activeCategory === 'All' || p.category === activeCategory)
    .filter(p => !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.desc.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen pt-20 bg-background">

      {/* Header */}
      <section className="bg-white py-16 px-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary">Our <span className="text-accent">Products</span></h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            High-precision industrial components engineered for performance and reliability across global sectors.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* 3D Configurator */}
        <div className="card-static overflow-hidden mb-12">
          <div className="grid md:grid-cols-3">
            <div className="md:col-span-2 h-[400px] bg-gradient-to-br from-gray-50 to-gray-100 relative cursor-grab active:cursor-grabbing">
              <CanvasErrorBoundary>
                <Canvas shadows camera={{ position: [0, 2, 5], fov: 45 }}>
                  <Suspense fallback={null}>
                    <ambientLight intensity={1.2} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} castShadow />
                    <pointLight position={[-10, 5, 5]} intensity={1.0} />
                    <spotLight position={[0, 10, 0]} angle={0.15} penumbra={1} intensity={1.5} castShadow />

                    <PresentationControls global config={{ mass: 2, tension: 500 }} snap={{ mass: 4, tension: 1500 }} rotation={[0, 0.3, 0]} polar={[-Math.PI / 3, Math.PI / 3]} azimuth={[-Math.PI / 1.4, Math.PI / 2]}>
                      <Float rotationIntensity={1} floatIntensity={2} speed={2}>
                        <group position={[0, -0.5, 0]}>
                          <mesh castShadow receiveShadow><cylinderGeometry args={[1, 1, 0.5, 32]} /><meshPhysicalMaterial {...materials[activeMaterial]} /></mesh>
                          <mesh castShadow receiveShadow position={[0, 0.25, 0]}><cylinderGeometry args={[0.5, 0.5, 1, 32]} /><meshPhysicalMaterial {...materials[activeMaterial]} /></mesh>
                          <mesh castShadow receiveShadow position={[0, 0.75, 0]}><torusGeometry args={[0.8, 0.2, 16, 100]} /><meshPhysicalMaterial {...materials[activeMaterial]} /></mesh>
                        </group>
                      </Float>
                    </PresentationControls>

                    <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={0.5} far={4} />
                  </Suspense>
                </Canvas>
              </CanvasErrorBoundary>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white px-3 py-1.5 rounded-full text-xs text-text-muted shadow-md border border-gray-100">
                <Loader className="animate-spin text-primary" size={14} />
                Drag to rotate • Scroll to zoom
              </div>
            </div>
            <div className="bg-white border-l border-border p-6 flex flex-col">
              <h2 className="text-xl font-bold text-secondary mb-6 flex items-center gap-2">
                <Settings className="text-primary" size={20} /> Configure Part
              </h2>
              <div className="mb-6">
                <h3 className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-3 flex items-center gap-2"><Layers size={14} /> Select Material</h3>
                <div className="space-y-2">
                  {Object.keys(materials).map(mat => (
                    <button key={mat} onClick={() => setActiveMaterial(mat)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${activeMaterial === mat ? 'bg-primary text-white border-primary shadow-md' : 'bg-gray-50 border-border text-text-secondary hover:border-primary hover:text-primary'
                        }`}
                    >{mat}</button>
                  ))}
                </div>
              </div>
              <div className="mt-auto">
                <div className="bg-primary rounded-xl p-4 mb-3 text-center shadow-lg transition-transform hover:scale-105">
                  <p className="text-xs text-white/70 mb-1 font-medium">Interested?</p>
                  <p className="text-lg font-bold !text-white">Request a Quote</p>
                </div>
                <button className="w-full btn-primary text-sm">Generate CAD File</button>
              </div>
            </div>
          </div>
        </div>

        {/* Admin Toggle + Search + Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${activeCategory === cat ? 'bg-primary text-white border-primary shadow-md' : 'bg-white border-border text-text-secondary hover:border-primary hover:text-primary'
                  }`}
              >{cat}</button>
            ))}
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
              <input type="text" placeholder="Search products..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="input-light !pl-10 !py-2 text-sm" />
            </div>
            <button onClick={() => setIsAdmin(!isAdmin)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${isAdmin ? 'bg-accent text-white border-accent' : 'bg-white text-text-muted border-border hover:border-primary'}`}>
              <Settings size={14} /> {isAdmin ? 'Admin: ON' : 'Admin'}
            </button>
          </div>
        </div>

        {isAdmin && (
          <div className="mb-6">
            <button onClick={handleAdd} className="btn-primary text-sm flex items-center gap-2">
              <Plus size={16} /> Add New Product
            </button>
          </div>
        )}

        {/* Product Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-48">
            <Loader className="animate-spin text-primary" size={36} />
          </div>
        ) : (
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredProducts.map(product => (
                <PerspectiveCard
                  key={product.id}
                  layout
                  initial={{ x: -100, opacity: 0, rotateY: -45 }}
                  whileInView={{ x: 0, opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  tiltMax={10}
                  glareOpacity={0.1}
                  className="group"
                >
                  <div className="card-light overflow-hidden flex flex-col h-full">
                    {isAdmin && (
                      <div className="absolute top-3 right-3 z-20 flex gap-1.5">
                        <button onClick={() => handleEdit(product)} className="p-1.5 bg-white/90 text-primary rounded-lg shadow-sm hover:bg-primary hover:text-white transition-colors"><Edit2 size={14} /></button>
                        <button onClick={() => handleDelete(product.id)} className="p-1.5 bg-white/90 text-red-500 rounded-lg shadow-sm hover:bg-red-500 hover:text-white transition-colors"><Trash2 size={14} /></button>
                      </div>
                    )}
                    <div className="w-full h-48 overflow-hidden relative">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => { e.target.onerror = null; e.target.src = '/images/product_gears.png'; }} />
                      <span className="absolute top-3 left-3 badge-primary">{product.category}</span>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-base font-bold text-secondary mb-2 line-clamp-1">{product.name}</h3>
                      <p className="text-xs text-text-muted mb-3 line-clamp-2">{product.desc}</p>
                      <ul className="space-y-1.5 mb-4 flex-grow">
                        {product.specs && product.specs.slice(0, 4).map((spec, i) => (
                          <li key={i} className={`text-xs flex items-start gap-1.5 ${spec.startsWith('MOQ') || spec.startsWith('Lead') ? 'text-primary font-semibold' : 'text-text-secondary'}`}>
                            <ChevronRight className="text-primary shrink-0 mt-0.5" size={12} />{spec}
                          </li>
                        ))}
                      </ul>
                      <div className="flex gap-2 mt-auto">
                        <Link to="/contact" className="flex-1 btn-primary text-xs text-center !py-2">View Details</Link>
                        <button className="p-2 rounded-xl border border-border hover:border-primary hover:text-primary text-text-muted transition-colors" title="Download Brochure"><Download size={16} /></button>
                      </div>
                    </div>
                  </div>
                </PerspectiveCard>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Admin Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60">
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} className="bg-white border border-border rounded-2xl w-full max-w-2xl shadow-2xl">
              <div className="flex justify-between items-center p-6 border-b border-border">
                <h2 className="text-xl font-bold text-secondary flex items-center gap-2">
                  <Settings className="text-primary" size={20} />
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button onClick={() => setShowModal(false)} className="text-text-muted hover:text-secondary p-1 rounded-lg hover:bg-gray-100 transition-colors"><X size={20} /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">Product Name</label>
                    <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="input-light" placeholder="e.g. Titanium V-Block" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">Category</label>
                    <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} className="input-light">
                      {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">Image URL</label>
                  <input required type="url" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} className="input-light" placeholder="https://..." />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">Description</label>
                  <textarea required rows={2} value={formData.desc} onChange={e => setFormData({ ...formData, desc: e.target.value })} className="input-light resize-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">Specifications (comma separated)</label>
                  <textarea required rows={2} value={formData.specs} onChange={e => setFormData({ ...formData, specs: e.target.value })} className="input-light resize-none font-mono text-sm" />
                </div>
                <div className="flex justify-end gap-3 pt-4 border-t border-border">
                  <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 rounded-xl border border-border text-text-secondary text-sm font-medium hover:bg-gray-50 transition-colors">Cancel</button>
                  <button type="submit" className="btn-primary text-sm flex items-center gap-2"><Save size={16} /> {editingProduct ? 'Save Changes' : 'Add Product'}</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Custom Tooling Section */}
      <section className="bg-background py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card-static bg-secondary relative overflow-hidden shadow-2xl border border-white/10 group min-h-[450px] flex items-center">
            {/* Background Video */}
            <div className="absolute inset-0 z-0">
              <video
                src="https://assets.mixkit.co/videos/47257/47257-720.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
              />
              {/* Refined Overlay for better clarity */}
              <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/40 to-transparent"></div>
            </div>

            <div className="max-w-3xl relative z-10 p-10 md:p-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-5xl font-bold mb-6 font-heading !text-white italic drop-shadow-2xl">Custom <span className="text-accent italic">Tooling & Die</span> Development</h2>
                <p className="!text-white text-lg leading-relaxed mb-8 max-w-2xl drop-shadow-lg font-medium">
                  Need a part that isn't in our standard catalog? Our specialized Tool Room team can design and develop custom jigs, fixtures, and injection moulds for your specific requirements.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-10">
                  {[
                    'In-house VMC-driven mould making',
                    'Hardened steel dies (H13 / D2 / P20)',
                    'Rapid prototype development in 15 days',
                    'Tooling life-cycle maintenance'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 group/item">
                      <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white transition-transform group-hover/item:scale-110 shadow-xl">
                        <Plus size={14} className="!text-white" />
                      </div>
                      <span className="text-sm font-semibold text-white drop-shadow-md">{item}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <Link to="/contact" className="btn-accent inline-flex items-center gap-2 shadow-2xl shadow-accent/40">
                    Request Custom Quote <ChevronRight size={18} />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter (Footer spacing) */}
      <div className="mb-20"></div>

    </div>
  );
};

export default Products;
