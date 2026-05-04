import React from 'react';
import { motion } from 'framer-motion';
import PerspectiveCard from '../components/ui/PerspectiveCard';
import { ShieldCheck, CheckCircle2, Award, Microscope, FileText, ClipboardList, Target } from 'lucide-react';

const qualityPolicies = [
  { icon: <ShieldCheck size={24} />, title: 'Zero-Defect Manufacturing', desc: 'Our production floor follows strict first-pass yield targets ensuring minimal rework and zero-defect deliveries.' },
  { icon: <Microscope size={24} />, title: '100% Final Inspection', desc: 'Every single lot is 100% inspected before dispatch — no statistical sampling on critical parts.' },
  { icon: <FileText size={24} />, title: 'Full Traceability', desc: 'Every component is traceable from raw material heat number to final dispatch via our ERP-linked OTN system.' },
  { icon: <ClipboardList size={24} />, title: 'Documented Processes', desc: 'All processes follow documented SOPs and work instructions, reviewed and updated quarterly.' },
];

const instruments = [
  { name: 'CMM (Zeiss Contura G2)', spec: 'Accuracy: ±0.002mm | Range: 700x1000x600mm' },
  { name: 'Digital Height Master', spec: 'Mitutoyo Linear Height LH-600E (Accuracy: 1.1μm)' },
  { name: 'Surface Roughness Tester', spec: 'Taylor Hobson Surtronic S-128 (Ra, Rz, Rt)' },
  { name: 'Profile Projector', spec: 'Nikon V-12B with Digital Readout (10x, 20x, 50x)' },
  { name: 'Hardness Testers', spec: 'Rockwell, Brinell & Vickers (Digital Load Cell)' },
  { name: 'Roundness / Cylindricity', spec: 'Mitutoyo Roundtest for precision shafts' },
  { name: 'Ultrasonic Flaw Detector', spec: 'Olympus EPOCH for internal defect testing' },
  { name: 'Air Gauges & Calibration', spec: 'For sub-micron diameter monitoring' },
];

const Quality = () => {
  return (
    <div className="min-h-screen pt-20 bg-background">
      <section className="bg-white py-16 px-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">Quality Assurance</p>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary">Uncompromising <span className="text-accent">Quality Standards</span></h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            Delivering zero-defect precision components through rigorous testing and advanced metrology.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Quality Policies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {qualityPolicies.map((p, i) => (
            <div key={i} className="group">
              <PerspectiveCard tiltMax={10} glareOpacity={0.1} delay={i * 0.1}>
                <div className="card-light p-6 flex gap-4 h-full">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-primary flex items-center justify-center text-white shadow-md">
                    {React.cloneElement(p.icon, { className: '!text-white' })}
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary mb-2">{p.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </PerspectiveCard>
            </div>
          ))}
        </div>

        {/* QA Lab */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          <PerspectiveCard tiltMax={5} glareOpacity={0.05}>
            <div className="rounded-2xl overflow-hidden border border-border">
              <img src="/images/quality_inspection.png" alt="Quality Lab" className="w-full h-80 object-cover" />
            </div>
          </PerspectiveCard>
          <div>
            <h2 className="text-2xl font-bold text-secondary mb-4 font-heading">Quality Assurance Lab</h2>
            <p className="text-text-secondary mb-5 leading-relaxed">Our air-conditioned metrology lab is equipped with NABL-traceable instruments calibrated annually.</p>
            <ul className="space-y-4">
              {instruments.map((inst, i) => (
                <li key={i} className="flex gap-4 p-3 rounded-xl bg-gray-50 border border-border hover:border-primary/30 transition-colors group">
                  <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center shrink-0 shadow-sm">
                    <CheckCircle2 size={16} className="!text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary text-sm">{inst.name}</h4>
                    <p className="text-[10px] text-text-muted mt-1 uppercase tracking-wider">{inst.spec}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Traceability & Documentation */}
        <div className="mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            { [
              { title: 'Mill Test Certificate', code: 'MTC / RMTC', desc: 'Sourcing proof for chemical and physical properties.' },
              { title: 'In-Process Inspection', code: 'IPIR Report', desc: 'Real-time dimension logs at every machine center.' },
              { title: 'Heat Treatment Log', code: 'HTR Record', desc: 'Time-temperature graphs and hardness results.' },
              { title: 'Final Inspection', code: 'FIR / PDI', desc: '100% verification report before shipment dispatch.' },
            ].map((doc, i) => (
              <div key={i} className="group">
                <PerspectiveCard tiltMax={12} glareOpacity={0.1} delay={i * 0.1}>
                  <div className="card-light p-6 h-full">
                    <div className="text-primary font-black text-3xl mb-3 transition-transform group-hover:scale-110 origin-left">0{i + 1}</div>
                    <h4 className="font-bold text-secondary mb-1">{doc.title}</h4>
                    <p className="text-[10px] text-primary font-bold mb-3 tracking-widest">{doc.code}</p>
                    <p className="text-xs text-text-muted leading-relaxed">{doc.desc}</p>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-secondary rounded-3xl p-12 text-center text-white border-none shadow-2xl overflow-hidden relative">
          {/* Subtle decoration instead of blur */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full"></div>
          <h2 className="text-2xl font-bold mb-6 !text-white text-center">Our <span className="!text-white">Certifications</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            { [
              { name: 'ISO 9001:2015', sub: 'Quality Management' },
              { name: 'IATF 16949', sub: 'Automotive Standard' },
              { name: 'AS9100 Rev D', sub: 'Aerospace Compliant' },
              { name: 'CE Marked', sub: 'European Conformity' },
              { name: 'MSME Registered', sub: 'Govt. of India' },
              { name: 'NABL Traceable', sub: 'Calibrated Lab' },
            ].map((c, i) => (
              <div key={i} className="group">
                <PerspectiveCard tiltMax={8} glareOpacity={0.15} delay={i * 0.05}>
                  <div className="p-5 rounded-2xl border border-white/20 hover:border-primary hover:bg-primary/20 transition-all duration-300 bg-white/5 h-full flex flex-col justify-center">
                    <Award size={28} className="text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                    <p className="font-bold text-white text-sm group-hover:!text-white transition-colors">{c.name}</p>
                    <p className="text-white/60 text-[10px] mt-1">{c.sub}</p>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quality;
