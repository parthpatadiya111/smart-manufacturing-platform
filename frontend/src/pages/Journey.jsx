import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, TrendingUp, Factory, Users, Award, Cpu } from 'lucide-react';

const milestones = [
  { year: '2004', title: 'Foundation', desc: 'Started as a small job-shop with conventional lathes in GIDC industrial estate.', icon: <Factory size={20} />, color: 'bg-primary text-white' },
  { year: '2008', title: 'First CNC Machine', desc: 'Invested in our first CNC turning centre, marking the shift to precision manufacturing.', icon: <Cpu size={20} />, color: 'bg-primary text-white' },
  { year: '2012', title: 'ISO 9001 Certified', desc: 'Achieved ISO 9001:2008 certification — a commitment to quality management.', icon: <Award size={20} />, color: 'bg-primary text-white' },
  { year: '2015', title: 'Expanded to 20,000 sq ft', desc: 'Moved to a larger facility with in-house heat treatment and surface finishing.', icon: <TrendingUp size={20} />, color: 'bg-primary text-white' },
  { year: '2019', title: '100+ Workforce', desc: 'Team grew to 100+ skilled engineers and technicians across 3 shifts.', icon: <Users size={20} />, color: 'bg-primary text-white' },
  { year: '2023', title: '50,000 sq ft Facility', desc: 'Completed phase-2 expansion with 40+ CNC/VMC machines and a dedicated QA lab.', icon: <Factory size={20} />, color: 'bg-primary text-white' },
  { year: '2025', title: 'Digital Transformation', desc: 'Launched ERP-integrated production tracking and digital customer portal.', icon: <Cpu size={20} />, color: 'bg-primary text-white' },
];

const Journey = () => {
  return (
    <div className="min-h-screen pt-20 bg-background">
      <section className="bg-white py-16 px-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary">Our <span className="text-accent">Journey</span></h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">20+ years of growth, innovation, and unwavering commitment to quality</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>
          <div className="space-y-10">
            {milestones.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="flex gap-6"
              >
                <div className="shrink-0">
                <div className={`w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg z-10 relative`}>
                  {React.cloneElement(m.icon, { className: '!text-white' })}
                </div>
                </div>
                <div className="card-light p-5 flex-1">
                  <span className="text-xs font-bold text-primary tracking-wider">{m.year}</span>
                  <h3 className="text-lg font-bold text-secondary mt-1">{m.title}</h3>
                  <p className="text-text-secondary text-sm mt-2 leading-relaxed">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Journey;
