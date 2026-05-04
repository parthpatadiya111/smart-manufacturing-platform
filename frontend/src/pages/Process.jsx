import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings, Droplets, Flame, CheckCircle2, Package,
  Truck, FileText, ClipboardList, Microscope, Layers,
  ChevronDown, ArrowRight
} from 'lucide-react';
import PerspectiveCard from '../components/ui/PerspectiveCard';

const processSteps = [
  {
    number: '01', icon: <FileText size={28} />, title: 'RFQ & Feasibility',
    color: 'bg-secondary', lightBg: 'bg-secondary/5', textColor: 'text-secondary',
    summary: 'Initial engineering review of drawings (2D/3D), tolerances, and material specs.',
    details: ['Costing and technical feasibility analysis', 'Material grade recommendation (SS, Al, MS, Alloys)', 'Project timeline and production scheduling', 'MOQ and commercial terms finalization'],
    videoId: 'ht9GwXQMgpo',
  },
  {
    number: '02', icon: <Settings size={28} />, title: 'CAD/CAM Simulation',
    color: 'bg-primary', lightBg: 'bg-primary/5', textColor: 'text-primary',
    summary: 'Virtual modeling and toolpath optimization to ensure precision and reduce waste.',
    details: ['SolidWorks / AutoCAD drawing preparation', 'Mastercam / Fusion 360 toolpath simulation', 'Collision detection and cycle-time optimization', 'Jig and Fixture design for complex geometries'],
    videoId: 'g089okYiuKk',
  },
  {
    number: '03', icon: <Layers size={28} />, title: 'Prototyping (Pilot Run)',
    color: 'bg-secondary', lightBg: 'bg-secondary/5', textColor: 'text-secondary',
    summary: 'Small batch production to validate the manufacturing process before mass production.',
    details: ['First Article Inspection (FAI) with report', 'Process capability index (Cp/Cpk) checking', 'Surface finish and cosmetic approval', 'Customer sign-off for bulk production'],
    videoId: 'oLGnMN6UL4c',
  },
  {
    number: '04', icon: <ClipboardList size={28} />, title: 'Raw Material Sourcing',
    color: 'bg-primary', lightBg: 'bg-primary/5', textColor: 'text-primary',
    summary: 'Only certified raw material from approved vendors with Mill Test Certificates.',
    details: ['Traceable sourcing with Heat No. tracking', 'Incoming chemical & physical composition testing', 'Ultrasonic testing (UT) for internal defects if required', 'Quarantine and tagging for FIFO management'],
    videoId: 'nxEZNk-BTjc',
  },
  {
    number: '05', icon: <Settings size={28} />, title: 'Precision Machining',
    color: 'bg-secondary', lightBg: 'bg-secondary/5', textColor: 'text-secondary',
    summary: 'High-speed CNC/VMC processing with automated tool monitoring.',
    details: ['High-speed multi-axis CNC Turning & Milling', 'Spindle speeds up to 12,000 RPM for mirror finish', 'Live tooling for complex cross-drilled features', 'In-process gauging and offset adjustments'],
    videoId: 'xSl2mpbWbc0',
  },
  {
    number: '06', icon: <Droplets size={28} />, title: 'Secondary Operations',
    color: 'bg-primary', lightBg: 'bg-primary/5', textColor: 'text-primary',
    summary: 'Additional processing like drilling, tapping, and grinding for tight fits.',
    details: ['Centerless and internal grinding', 'Tapping, reaming, and specialized broaching', 'Magnetic deburring and vibratory finishing', 'Slotting and secondary turning operations'],
    videoId: 'yuq4ntKC_L0',
  },
  {
    number: '07', icon: <Flame size={28} />, title: 'Surface Treatment',
    color: 'bg-secondary', lightBg: 'bg-secondary/5', textColor: 'text-secondary',
    summary: 'In-house or partner-managed heat treatment and coatings.',
    details: ['Case hardening, Nitriding, and Annealing', 'Zinc plating, powder coating, and Anodizing', 'Chrome plating and passivating for SS', 'Final hardness spot tests with record'],
    videoId: 'Iab-KbFkaSQ',
  },
  {
    number: '08', icon: <Microscope size={28} />, title: 'Quality Assurance',
    color: 'bg-primary', lightBg: 'bg-primary/5', textColor: 'text-primary',
    summary: 'CMM inspection and metrology lab validation for every batch.',
    details: ['Digital height gauge and CMM measurement', 'Surface roughness profilometer validation', 'Thread and plug gauge 100% checking', 'Non-Destructive Testing (NDT) if specified'],
    videoId: 'P2hUuBNcBjw',
  },
  {
    number: '09', icon: <Package size={28} />, title: 'Assembly & Testing',
    color: 'bg-secondary', lightBg: 'bg-secondary/5', textColor: 'text-secondary',
    summary: 'Building sub-assemblies and performing final function tests.',
    details: ['Component sub-assembly and integration', 'Mechanical function and torque testing', 'Cleanroom packing for sensitive parts', 'Final visual check for burrs and scratches'],
    videoId: 'UHWnp8VZPDY',
  },
  {
    number: '10', icon: <Truck size={28} />, title: 'Packaging & Dispatch',
    color: 'bg-primary', lightBg: 'bg-primary/5', textColor: 'text-primary',
    summary: 'Export-grade packaging with full digital traceability.',
    details: ['VCI packing for corrosion protection', 'Custom wooden crates for heavy freight', 'Digital dispatch tracking and e-Way bills', 'Inspection reports included in each shipment'],
    videoId: 'aX3X8EaTC3k',
  },
];

const Process = () => {
  const [expanded, setExpanded] = useState(null);
  const [hoveredStep, setHoveredStep] = useState(null);

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Header */}
      <section className="bg-white py-16 px-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">How We Work</p>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary">Our Manufacturing <span className="text-accent">Process</span></h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            A systematic, quality-driven approach from raw material to finished precision component.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> ISO 9001:2015</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> 100% Inspection</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> Full Traceability</span>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row justify-center gap-12 xl:gap-16">
          <div className="flex-1 max-w-4xl w-full">
            {/* Timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block"></div>

              <div className="space-y-8">
                {processSteps.map((step, idx) => {
                  const isOpen = expanded === idx;
                  return (
                    <div key={idx} className="flex gap-6 md:gap-8">
                      <div className="hidden md:flex flex-col items-center shrink-0">
                        <div className={`w-16 h-16 rounded-2xl ${step.color} text-white flex items-center justify-center font-bold text-lg shadow-lg z-10`}>
                          {step.number}
                        </div>
                      </div>

                      <div className="flex-1">
                        <PerspectiveCard tiltMax={5} glareOpacity={0.05} delay={idx * 0.05}>
                          <div
                            className={`card-light overflow-hidden cursor-pointer transition-all duration-300 h-full ${isOpen ? 'ring-2 ring-primary/20' : ''} ${hoveredStep === idx ? 'ring-2 ring-primary border-primary' : ''}`}
                            onClick={() => setExpanded(isOpen ? null : idx)}
                            onMouseEnter={() => setHoveredStep(idx)}
                            onMouseLeave={() => setHoveredStep(null)}
                          >
                            <div className="p-6">
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-4">
                                  <div className={`w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0 md:hidden`}>
                                    {React.cloneElement(step.icon, { size: 24, className: '!text-white' })}
                                  </div>
                                  <div className={`w-12 h-12 rounded-xl bg-primary hidden md:flex items-center justify-center shrink-0`}>
                                    {React.cloneElement(step.icon, { size: 24, className: '!text-white' })}
                                  </div>
                                  <div>
                                    <span className={`text-xs font-semibold uppercase tracking-wider ${step.textColor}`}>Step {step.number}</span>
                                    <h3 className="text-lg font-bold text-secondary">{step.title}</h3>
                                  </div>
                                </div>
                                <ChevronDown size={20} className={`text-text-muted shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                              </div>
                              <p className="text-text-secondary text-sm mt-3 leading-relaxed">{step.summary}</p>
                            </div>

                            <AnimatePresence>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="overflow-hidden"
                                >
                                  <div className="px-6 pb-6 border-t border-border pt-4">
                                    <ul className="space-y-2.5">
                                      {step.details.map((d, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                                          <ArrowRight size={14} className={`${step.textColor} shrink-0 mt-0.5`} />
                                          {d}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </PerspectiveCard>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side Sticky Video */}
          <div className="hidden lg:block w-[400px] xl:w-[480px] shrink-0">
            <div className="sticky top-32">
              <AnimatePresence mode="wait">
                {hoveredStep !== null ? (
                  <motion.div
                    key={hoveredStep}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.2 }}
                    className="bg-secondary p-1 rounded-3xl overflow-hidden shadow-2xl border border-white/10"
                  >
                    <div className="bg-white/5 rounded-2xl overflow-hidden">
                      <div className="px-5 py-4 border-b border-white/10 flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl ${processSteps[hoveredStep].color} text-white flex items-center justify-center font-bold text-sm shadow-md shrink-0`}>
                          {processSteps[hoveredStep].number}
                        </div>
                        <h4 className="text-white font-bold text-lg">
                          {processSteps[hoveredStep].title}
                        </h4>
                      </div>
                      <div className="relative w-full aspect-video bg-black">
                        <iframe
                          key={processSteps[hoveredStep].videoId}
                          src={`https://www.youtube.com/embed/${processSteps[hoveredStep].videoId}?autoplay=1&mute=1&loop=1&playlist=${processSteps[hoveredStep].videoId}&controls=0&modestbranding=1&rel=0`}
                          allow="autoplay; encrypted-media"
                          allowFullScreen
                          className="w-full h-full border-0"
                          title={processSteps[hoveredStep].title}
                        />
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-[300px] flex flex-col items-center justify-center text-text-muted border-2 border-dashed border-border rounded-3xl p-6 text-center"
                  >
                    <Package size={48} className="mb-4 opacity-30" />
                    <p className="font-medium text-text-secondary">Hover over a process step<br />to see the operation video.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Process CTA Section */}
        <div className="max-w-5xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-2xl border border-primary/20"
            style={{ background: 'linear-gradient(135deg, #1E3A5F 0%, #0F766E 60%, #115E59 100%)' }}
          >
            {/* Background decorative blobs using site colors */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-primary-light/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 p-10 md:p-14">
              <div className="grid md:grid-cols-2 gap-10 items-center">

                {/* Left: Text */}
                <div>
                  <span className="inline-block text-accent text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full border border-accent/40 bg-accent/10">
                    End-to-End Manufacturing
                  </span>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
                    From Blueprint to <span className="text-accent">Batch Delivery</span>
                  </h2>
                  <p className="text-white/75 text-sm leading-relaxed mb-8">
                    Our 10-step process is engineered for zero compromise — precision machining, certified materials, full traceability, and on-time dispatch. Every batch is a commitment.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      Request a Quote
                      <ChevronDown size={16} className="-rotate-90" />
                    </a>
                    <a
                      href="/infrastructure"
                      className="inline-flex items-center gap-2 border border-white/40 hover:border-primary-light text-white hover:text-primary-light font-semibold text-sm px-6 py-3 rounded-xl transition-all duration-300 hover:bg-white/10"
                    >
                      View Capabilities
                    </a>
                  </div>
                </div>

                {/* Right: Process highlights */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: <CheckCircle2 size={20} />, label: 'ISO 9001:2015 Certified', sub: 'Quality Management System' },
                    { icon: <ArrowRight size={20} />, label: '10-Step Process', sub: 'Systematic & Traceable' },
                    { icon: <CheckCircle2 size={20} />, label: '100% FAI Reports', sub: 'First Article Inspection' },
                    { icon: <ArrowRight size={20} />, label: 'Zero-Defect Policy', sub: 'Rework or Replace, Free' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 bg-white/8 hover:bg-white/15 border border-white/15 hover:border-primary-light/40 rounded-xl p-4 transition-all duration-300">
                      <div className="text-accent mt-0.5 shrink-0">{item.icon}</div>
                      <div>
                        <p className="text-white text-sm font-semibold leading-snug">{item.label}</p>
                        <p className="text-white/55 text-xs mt-0.5">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Process;
