import React from 'react';
import { motion } from 'framer-motion';
import PerspectiveCard from '../components/ui/PerspectiveCard';
import { Factory, Target, Eye, Award, Users, Settings2, Layers, ShieldCheck, Cpu, Wrench, CheckCircle2, TrendingUp, Map, Clock } from 'lucide-react';

const statItems = [
  { value: '20+', label: 'Years in Operation' },
  { value: '50,000', label: 'Sq Ft Facility' },
  { value: '250+', label: 'Skilled Workforce' },
  { value: '1200+', label: 'Projects Delivered' },
];

const coreValues = [
  { icon: <ShieldCheck size={28} />, title: 'Zero-Defect Commitment', desc: 'Every component undergoes multi-stage quality checks before leaving our floor.', color: 'bg-primary !text-white' },
  { icon: <Clock size={28} />, title: 'On-Time Delivery', desc: 'Strict production planning ensures we meet deadlines — without exception.', color: 'bg-primary !text-white' },
  { icon: <Cpu size={28} />, title: 'Technology-Driven', desc: 'We continuously invest in CNC, VMC, and IoT-enabled machine monitoring.', color: 'bg-primary !text-white' },
  { icon: <Users size={28} />, title: 'Skilled Manpower', desc: 'Our team of 250+ trained engineers and technicians drive our operational excellence.', color: 'bg-primary !text-white' },
];

const capabilities = [
  { title: 'CNC Turning & Milling', desc: 'High-precision multi-axis CNC turning and milling for complex geometries.', icon: <Settings2 size={22} /> },
  { title: 'VMC Machining', desc: 'Vertical Machining Centres with live tooling for tight-tolerance components.', icon: <Wrench size={22} /> },
  { title: 'Sheet Metal Fabrication', desc: 'Laser cutting, bending, and welding for custom sheet metal assemblies.', icon: <Layers size={22} /> },
  { title: 'Heat Treatment', desc: 'In-house hardening, annealing, and case-hardening facilities.', icon: <Factory size={22} /> },
  { title: 'Surface Finishing', desc: 'Zinc plating, powder coating, anodizing, and mirror polishing.', icon: <TrendingUp size={22} /> },
  { title: 'Assembly & Testing', desc: 'Sub-assembly and full assembly with functional testing protocols.', icon: <CheckCircle2 size={22} /> },
];

const certifications = [
  { name: 'ISO 9001:2015', body: 'Quality Management System', color: 'text-primary border-primary/30' },
  { name: 'MSME Registered', body: 'Ministry of MSME, Govt. of India', color: 'text-primary border-primary/30' },
  { name: 'GST Compliant', body: 'GIN Registered Unit', color: 'text-primary border-primary/30' },
  { name: 'CE Marked', body: 'European Conformity Standard', color: 'text-primary border-primary/30' },
];

const About = () => {
  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Header */}
      <section className="bg-white py-16 px-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">Who We Are</p>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary">Built on Precision. <span className="text-accent">Driven by Purpose.</span></h1>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            IndusTech Manufacturing is a leading precision engineering and fabrication unit based in Gujarat — delivering world-class metal components since 2004.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-border"
          >
            <img src="/images/factory_interior.png" alt="Factory Interior" className="w-full h-[380px] object-cover" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
            <h2 className="text-3xl font-bold mb-5 text-secondary font-heading">Our Story</h2>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>Founded in <strong className="text-secondary">2004</strong> by experienced engineers, IndusTech started as a small job-shop in GIDC with conventional lathes and 12 workers.</p>
              <p>Over the years, we upgraded to CNC turning centres, VMCs, and automated inspection. By 2015, we had grown to <strong className="text-secondary">20,000 sq ft</strong> serving pan-India clients.</p>
              <p>Today, our <strong className="text-secondary">50,000 sq ft</strong> plant houses 40+ CNC/VMC machines, in-house heat treatment, a quality lab, and 250+ team members — delivering <strong className="text-secondary">1,200+ projects</strong> across multiple sectors.</p>
            </div>
            <div className="mt-5 flex items-center gap-2 text-text-muted text-sm">
              <Map size={16} className="text-primary" /> GIDC Industrial Estate, Gujarat, India
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-20">
          {statItems.map((s, i) => (
            <div key={i} className="group h-full">
              <PerspectiveCard tiltMax={10} glareOpacity={0.1} delay={i * 0.1} className="h-full">
                <div className="card-light p-6 text-center h-full flex flex-col items-center justify-center">
                  <p className="text-3xl font-bold text-primary mb-1">{s.value}</p>
                  <p className="text-text-muted text-sm">{s.label}</p>
                </div>
              </PerspectiveCard>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          <div className="group h-full">
            <PerspectiveCard tiltMax={5} glareOpacity={0.05} className="h-full">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="card-light p-8 border-l-4 border-l-primary relative overflow-hidden h-full flex flex-col"
              >
                <div className="absolute top-4 right-4 text-primary/5"><Target size={80} /></div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-sm">
                    <Target size={20} className="!text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-secondary">Our Mission</h3>
                </div>
                <p className="text-text-secondary leading-relaxed mb-4">To manufacture precision-engineered components that empower industries — through rigorous quality, competitive pricing, and a customer-first approach.</p>
                <ul className="space-y-2 text-text-muted text-sm">
                  <li className="flex gap-2"><CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" /> Deliver on time, every time</li>
                  <li className="flex gap-2"><CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" /> ISO-certified quality at every stage</li>
                  <li className="flex gap-2"><CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" /> Flexible MOQs for SME customers</li>
                </ul>
              </motion.div>
            </PerspectiveCard>
          </div>
          <div className="group h-full">
            <PerspectiveCard tiltMax={5} glareOpacity={0.05} className="h-full">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                className="card-light p-8 border-l-4 border-l-primary/50 relative overflow-hidden h-full flex flex-col"
              >
                <div className="absolute top-4 right-4 text-primary/5"><Eye size={80} /></div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-sm">
                    <Eye size={20} className="!text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-secondary">Our Vision</h3>
                </div>
                <p className="text-text-secondary leading-relaxed mb-4">To become Gujarat's most trusted precision manufacturing hub — known for quality, transparency, and rapid adaptation to industrial demands.</p>
                <ul className="space-y-2 text-text-muted text-sm">
                  <li className="flex gap-2"><CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" /> Expand to 1,00,000 sq ft by 2030</li>
                  <li className="flex gap-2"><CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" /> Build export-ready product lines</li>
                  <li className="flex gap-2"><CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" /> In-house R&D for manufacturing innovation</li>
                </ul>
              </motion.div>
            </PerspectiveCard>
          </div>
        </div>

        {/* Milestones & Timeline */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-secondary font-heading mb-2">Our <span className="text-gradient-orange">Journey</span></h2>
            <p className="text-text-muted">Two decades of precision, growth, and industrial excellence.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 -z-10"></div>
            {[
              { year: '2004', title: 'The Genesis', desc: 'Started as a 12-man job shop with conventional lathes in GIDC.' },
              { year: '2010', title: 'CNC Evolution', desc: 'First fleet of CNC turning centers installed. Staff grew to 50.' },
              { year: '2015', title: 'Facility Expansion', desc: 'Moved to a 20,000 sq ft plant. Achieved ISO 9001 certification.' },
              { year: '2020', title: 'High-Tech Hub', desc: 'Added 5-axis VMCs and automated inspection. Sq ft doubled.' },
              { year: '2024', title: 'Industry 4.0', desc: 'Digital shop floor with ERP integration and 250+ experts.' },
            ].map((m, i) => (
              <div key={i} className="group h-full">
                <PerspectiveCard tiltMax={12} glareOpacity={0.1} delay={i * 0.1} className="h-full">
                  <div className="card-light p-6 text-center h-full flex flex-col items-center">
                    <div className="text-2xl font-black text-primary mb-2 group-hover:scale-110 transition-transform">{m.year}</div>
                    <h4 className="font-bold text-secondary mb-2 text-sm">{m.title}</h4>
                    <p className="text-text-muted text-xs leading-relaxed">{m.desc}</p>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>
        </div>

        {/* Capabilities */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-secondary font-heading mb-2">Manufacturing <span className="text-gradient-orange">Capabilities</span></h2>
            <p className="text-text-muted">End-to-end in-house manufacturing from raw material to finished component.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((cap, i) => (
              <div key={i} className="group h-full">
                <PerspectiveCard tiltMax={10} glareOpacity={0.1} delay={i * 0.08} className="h-full">
                  <div className="card-light p-5 flex gap-4 h-full">
                    <div className="w-11 h-11 shrink-0 rounded-xl bg-primary flex items-center justify-center text-white transition-colors">
                      {React.cloneElement(cap.icon, { className: '!text-white' })}
                    </div>
                    <div>
                      <h3 className="font-bold text-secondary mb-1">{cap.title}</h3>
                      <p className="text-text-muted text-sm leading-relaxed">{cap.desc}</p>
                    </div>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-secondary font-heading mb-2">What We <span className="text-gradient-orange">Stand For</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {coreValues.map((v, i) => (
              <div key={i} className="group h-full">
                <PerspectiveCard tiltMax={15} glareOpacity={0.15} delay={i * 0.1} className="h-full">
                  <div className="card-light p-6 text-center h-full flex flex-col">
                    <div className={`w-14 h-14 rounded-2xl ${v.color} flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110`}>
                      {React.cloneElement(v.icon, { className: '!text-white' })}
                    </div>
                    <h3 className="font-bold text-secondary mb-2">{v.title}</h3>
                    <p className="text-text-muted text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-secondary font-heading mb-2">Certifications & <span className="text-gradient-orange">Compliance</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {certifications.map((cert, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={`card-light p-6 text-center border ${cert.color.split(' ')[1]}`}
              >
                <Award size={36} className={`mx-auto mb-3 ${cert.color.split(' ')[0]}`} />
                <h3 className={`font-bold text-lg mb-1 ${cert.color.split(' ')[0]}`}>{cert.name}</h3>
                <p className="text-text-muted text-xs">{cert.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Leadership Team */}
        <div className="mt-28 mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-secondary font-heading mb-2">Technical <span className="text-gradient-orange">Leadership</span></h2>
            <p className="text-text-muted">Guided by over 60 years of combined engineering expertise.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Rajesh Shah', role: 'Founder & MD', exp: '35+ Yrs Exp', focus: 'Strategy & Growth' },
              { name: 'Amit Patel', role: 'Technical Director', exp: '20+ Yrs Exp', focus: 'Precision Machining' },
              { name: 'Snehal Mehta', role: 'Head of Quality', exp: '15+ Yrs Exp', focus: 'Six Sigma & Lean' },
              { name: 'Vikram Joshi', role: 'Operations Manager', exp: '12+ Yrs Exp', focus: 'Production Planning' },
            ].map((person, i) => (
              <div key={i} className="group h-full">
                <PerspectiveCard tiltMax={10} glareOpacity={0.1} delay={i * 0.1} className="h-full">
                  <div className="card-light p-6 text-center h-full flex flex-col">
                    <div className="w-20 h-20 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center group-hover:bg-secondary transition-all duration-300">
                      <Users size={32} className="!text-white" />
                    </div>
                    <h3 className="font-bold text-secondary text-lg mb-1">{person.name}</h3>
                    <p className="text-primary text-xs font-bold uppercase tracking-wider mb-2">{person.role}</p>
                    <div className="pt-3 border-t border-border text-text-muted text-xs space-y-1">
                      <p className="font-medium">{person.exp}</p>
                      <p>{person.focus}</p>
                    </div>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>
        </div>

        {/* Safety & Environment */}
        <div className="mb-20">
          <div className="card-static p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full"></div>
            <div className="grid md:grid-cols-2 gap-10 items-center relative">
              <div>
                <h2 className="text-3xl font-bold mb-4 text-secondary">Safety & <span className="text-primary">Environmental</span> Stewardship</h2>
                <p className="text-text-secondary leading-relaxed mb-6">We operate under a "Total Safety" culture, ensuring our workforce is protected through rigorous training and modern PPE protocols. Additionally, we've implemented solar power and zero-discharge waste management systems.</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                      <ShieldCheck size={18} className="!text-white" />
                    </div>
                    <span className="text-sm font-bold text-secondary">ISO 45001:2018</span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                      <Factory size={18} className="!text-white" />
                    </div>
                    <span className="text-sm font-bold text-secondary">ISO 14001:2015</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-slate-50 border border-border hover:border-primary/50 transition-colors">
                  <p className="text-2xl font-bold text-primary mb-1">Zero</p>
                  <p className="text-xs text-text-muted uppercase font-bold tracking-wider">Accident Plant</p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 border border-border hover:border-primary/50 transition-colors">
                  <p className="text-2xl font-bold text-primary mb-1">30%</p>
                  <p className="text-xs text-text-muted uppercase font-bold tracking-wider">Solar Powered</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
