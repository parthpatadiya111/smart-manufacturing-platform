import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import PerspectiveCard from '../components/ui/PerspectiveCard';
import {
  ArrowRight, ShieldCheck, Zap, Factory, Clock, Users, Package,
  CarFront, Shirt, HardHat, Tractor, Droplets, Shield,
  Star, Quote, CheckCircle2, Award, Headphones,
  Settings, Hammer, Microscope, Layers
} from 'lucide-react';
import { Link } from 'react-router-dom';

/* ─── Animated Counter ─── */
const Counter = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const counted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          const startTime = performance.now();
          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/* ─── Star Rating Component ─── */
const StarRating = ({ rating }) => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <Star key={i} size={16} className={i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'} />
    ))}
  </div>
);

const Home = () => {
  return (
    <div className="w-full">

      {/* ═══════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════ */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Full Background Video */}
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/factory_interior.png"
            className="w-full h-full object-cover object-top"
          >
            <source
              src="https://player.vimeo.com/progressive_redirect/playback/954322689/rendition/720p/file.mp4?loc=external&signature=77f7a0875d7fcbb533767a8e229d9bb53b31f14e20d98c92a1cb11471b2b8ede"
              type="video/mp4"
            />
          </video>
          {/* Ultra-subtle gradients for maximum video clarity while keeping text readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/40 via-[#0F172A]/10 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/20 via-transparent to-transparent"></div>
        </div>


        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center text-center">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >

              <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight mb-12 text-white drop-shadow-2xl">
                Precision{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-cyan-400">
                  Manufacturing
                </span>{' '}
                You Can Trust
              </h1>



            </motion.div>
          </div>
        </div>

        {/* Bottom Left Navigation Buttons */}
        <div className="absolute bottom-16 left-8 sm:left-12 z-20 flex flex-col sm:flex-row gap-5">
          <Link to="/contact">
            <button className="btn-industrial-orange flex items-center gap-2 text-base !px-8 !py-3.5 shadow-lg">
              Request a Quote <ArrowRight size={18} />
            </button>
          </Link>
          <Link to="/vendor/login">
            <button className="px-8 py-3.5 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-secondary hover:border-secondary transition-all duration-300 flex items-center gap-2 backdrop-blur-sm bg-white/5">
              Become a Vendor
            </button>
          </Link>
        </div>

        {/* Floating stat cards */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="absolute bottom-32 right-12 hidden lg:flex flex-col gap-3 z-10"
        >
          <div className="bg-white/95 rounded-lg shadow-xl p-2.5 flex items-center gap-2.5 group border border-white/20">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center transition-all duration-300 group-hover:scale-105 shadow-sm">
              <CheckCircle2 className="!text-white" size={16} />
            </div>
            <div>
              <p className="text-base font-bold text-secondary leading-none mb-0.5">99.8%</p>
              <p className="text-[9px] font-bold text-text-muted uppercase tracking-widest">Yield</p>
            </div>
          </div>
          <div className="bg-white/95 rounded-lg shadow-xl p-2.5 flex items-center gap-2.5 group border border-white/20">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center transition-all duration-300 group-hover:scale-105 shadow-sm">
              <Package className="!text-white" size={16} />
            </div>
            <div>
              <p className="text-base font-bold text-secondary leading-none mb-0.5">24/7</p>
              <p className="text-[9px] font-bold text-text-muted uppercase tracking-widest">Uptime</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          STATS SECTION
          ═══════════════════════════════════════════ */}
      <section className="py-16 bg-slate-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: 20, suffix: '+', label: 'Years of Experience', icon: <Clock size={28} className="text-industrial-orange" /> },
              { value: 500, suffix: '+', label: 'Trusted Clients', icon: <Users size={28} className="text-industrial-orange" /> },
              { value: 50000, suffix: '+', label: 'Products Delivered', icon: <Package size={28} className="text-industrial-orange" /> },
              { value: 98, suffix: '%', label: 'On-Time Delivery', icon: <Zap size={28} className="text-industrial-orange" /> },
            ].map((stat, idx) => (
              <div key={idx} className="group h-full">
                <PerspectiveCard tiltMax={12} glareOpacity={0.1} delay={idx * 0.1} className="h-full">
                  <div className="card-light p-6 text-center h-full flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 shadow-md">
                      {React.cloneElement(stat.icon, { size: 24, className: '!text-white' })}
                    </div>
                    <p className="text-2xl md:text-3xl font-bold text-secondary mb-1 font-heading tracking-tight">
                      <Counter end={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-xs text-text-muted font-semibold tracking-wider uppercase">{stat.label}</p>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          INDUSTRIES WE SERVE
          ═══════════════════════════════════════════ */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-heading"
            >
              Industries <span className="text-primary">We Serve</span>
            </motion.h2>
            <p className="section-subheading">
              Delivering precision-engineered components across key industrial sectors
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {[
              { icon: <CarFront size={28} />, title: 'Automotive' },
              { icon: <Shirt size={28} />, title: 'Textile' },
              { icon: <HardHat size={28} />, title: 'Construction' },
              { icon: <Tractor size={28} />, title: 'Agriculture' },
              { icon: <Droplets size={28} />, title: 'Oil & Gas' },
              { icon: <Shield size={28} />, title: 'Defense' },
            ].map((industry, idx) => (
              <div key={idx} className="group h-full">
                <PerspectiveCard tiltMax={15} glareOpacity={0.15} delay={idx * 0.05} className="h-full">
                  <div className="card-light p-5 text-center h-full flex flex-col items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 shadow-sm">
                      {React.cloneElement(industry.icon, { className: '!text-white transition-colors duration-300' })}
                    </div>
                    <h3 className="font-bold text-secondary text-xs uppercase tracking-wider group-hover:text-primary transition-colors">{industry.title}</h3>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          WHY CHOOSE US
          ═══════════════════════════════════════════ */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-heading"
            >
              Why Choose <span className="text-primary">Indus Tech</span>
            </motion.h2>
            <p className="section-subheading">
              Our commitment to quality, precision, and reliability sets us apart
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <ShieldCheck size={32} className="!text-white" />,
                title: 'Precision Engineering',
                desc: 'Tolerances as tight as ±0.005mm using advanced 5-axis CNC machining centres with real-time monitoring.',
                bg: 'bg-primary'
              },
              {
                icon: <Clock size={32} className="!text-white" />,
                title: 'On-Time Delivery',
                desc: '96% on-time delivery rate with local logistics support. Same-week delivery across the city.',
                bg: 'bg-primary'
              },
              {
                icon: <Award size={32} className="!text-white" />,
                title: 'ISO 9001:2015 Certified',
                desc: 'Every component backed by Final Inspection Reports, material traceability, and zero-defect commitment.',
                bg: 'bg-primary'
              },
              {
                icon: <Headphones size={32} className="!text-white" />,
                title: '24/7 Support',
                desc: 'Dedicated project managers and direct access to our engineering team on the production floor.',
                bg: 'bg-primary'
              },
            ].map((feature, idx) => (
              <div key={idx} className="group h-full">
                <PerspectiveCard tiltMax={10} glareOpacity={0.1} delay={idx * 0.12} className="h-full">
                  <div className="card-light p-7 h-full flex flex-col">
                    <div className={`w-14 h-14 rounded-2xl flex-shrink-0 ${feature.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                      {React.cloneElement(feature.icon, { className: '!text-white' })}
                    </div>
                    <h3 className="text-lg font-bold text-secondary mb-3">{feature.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          MANUFACTURING CAPABILITIES
          ═══════════════════════════════════════════ */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-heading"
            >
              Manufacturing <span className="text-primary">Capabilities</span>
            </motion.h2>
            <p className="section-subheading">
              State-of-the-art machinery and processes to deliver components of any complexity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'CNC Turning & Milling',
                desc: 'Multi-axis CNC lathes and VMCs with tolerances up to ±0.005mm. Capacity for parts from 5mm to 800mm diameter.',
                specs: ['Dia 5mm – 800mm', '±0.005mm Tolerance', '24/7 Operation'],
                icon: <Settings size={32} />,
              },
              {
                title: 'Sheet Metal Fabrication',
                desc: 'Laser cutting, CNC bending, welding, and powder coating. Full in-house capability for enclosures, brackets, and assemblies.',
                specs: ['Up to 20mm Thickness', 'Laser & Plasma Cut', 'MIG/TIG Welding'],
                icon: <Factory size={32} />,
              },
              {
                title: 'Forging & Casting',
                desc: 'Open die and closed die forging up to 500kg. Sand casting and investment casting for complex geometries.',
                specs: ['Up to 500kg Forgings', 'Sand & Investment', 'Heat Treatment'],
                icon: <Hammer size={32} />,
              },
              {
                title: 'Surface Treatment',
                desc: 'Electroplating, anodizing, powder coating, and phosphating. In-house and vetted partner facilities.',
                specs: ['Zinc Plating', 'Hard Chrome', 'Powder Coating'],
                icon: <Layers size={32} />,
              },
              {
                title: 'Quality Inspection Lab',
                desc: 'CMM measurement, surface roughness testing, hardness testing, and metallurgical analysis in our ISO-accredited lab.',
                specs: ['CMM Inspection', 'Rockwell / Vickers', 'Metallurgy Lab'],
                icon: <Microscope size={32} />,
              },
              {
                title: 'Assembly & Packaging',
                desc: 'Sub-assembly, final assembly, custom labeling, and export-ready packaging with anti-rust VCI protection.',
                specs: ['Sub-Assembly', 'VCI Packaging', 'Export Ready'],
                icon: <Package size={32} />,
              },
            ].map((cap, idx) => (
              <div key={idx} className="group h-full">
                <PerspectiveCard tiltMax={8} glareOpacity={0.05} delay={idx * 0.1} className="h-full">
                  <div className="card-light p-7 h-full flex flex-col transition-all duration-300">
                    <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      {React.cloneElement(cap.icon, { className: '!text-white' })}
                    </div>
                    <h3 className="text-lg font-bold text-secondary mb-2 transition-colors">{cap.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-4">{cap.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {cap.specs.map((spec, i) => (
                        <span key={i} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 transition-all duration-300">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          PRODUCTION PROCESS
          ═══════════════════════════════════════════ */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-heading"
            >
              Our Production <span className="text-primary">Process</span>
            </motion.h2>
            <p className="section-subheading">
              From inquiry to dispatch — a streamlined workflow ensuring quality at every stage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Inquiry & Feasibility', desc: 'We review your drawings, specifications, and volumes. Our engineering team evaluates feasibility and provides a detailed quotation within 24 hours.' },
              { step: '02', title: 'Material Procurement', desc: 'Raw materials sourced from SAIL, Tata Steel, and approved vendors with full mill test certificates and material traceability.' },
              { step: '03', title: 'CNC Machining', desc: 'Multi-axis CNC turning, milling, drilling, and grinding operations executed per approved process sheets with in-process inspection.' },
              { step: '04', title: 'Quality Inspection', desc: 'Every batch undergoes dimensional verification on CMM, hardness testing, surface finish check, and visual inspection before clearance.' },
              { step: '05', title: 'Surface Treatment', desc: 'Heat treatment, plating, coating, or painting as per customer requirements. Each treatment verified with test reports.' },
              { step: '06', title: 'Packing & Dispatch', desc: 'Anti-rust VCI packing, custom labeling, and timely dispatch via dedicated logistics. Real-time tracking provided to customers.' },
            ].map((process, idx) => (
              <div key={idx} className="group h-full">
                <PerspectiveCard tiltMax={10} glareOpacity={0.1} delay={idx * 0.1} className="h-full">
                  <div className="card-light p-6 cursor-default h-full flex flex-col">
                    <div className="flex gap-5">
                      <div className="shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-white font-bold text-lg font-heading group-hover:scale-110 transition-all duration-300 shadow-md">
                          {process.step}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-secondary mb-2 transition-colors">{process.title}</h3>
                        <p className="text-text-secondary text-sm leading-relaxed transition-colors">{process.desc}</p>
                      </div>
                    </div>
                  </div>
                </PerspectiveCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CERTIFICATIONS & MATERIAL GRADES
          ═══════════════════════════════════════════ */}
      <section className="py-16 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] opacity-40"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold font-heading !text-white mb-4"
            >
              Certifications & <span className="!text-white border-b-2 border-primary-light">Material Grades</span>
            </motion.h2>
            <p className="!text-white/70 max-w-2xl mx-auto text-sm font-medium">
              We work with internationally recognized standards and premium material grades
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-2xl p-7"
            >
              <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                <Award size={22} className="text-primary-light" /> Quality Certifications
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: 'ISO 9001:2015', desc: 'Quality Management' },
                  { name: 'ISO 14001:2015', desc: 'Environmental Mgmt' },
                  { name: 'IATF 16949', desc: 'Automotive Quality' },
                  { name: 'CE Marking', desc: 'European Compliance' },
                ].map((cert, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-primary-light/30 transition-colors">
                    <p className="text-white font-semibold text-sm">{cert.name}</p>
                    <p className="text-white/50 text-xs mt-1">{cert.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Material Grades */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-2xl p-7"
            >
              <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                <Factory size={22} className="text-primary-light" /> Material Grades We Process
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {[
                  'EN8', 'EN19', 'EN24', 'EN31', 'EN353',
                  'SS 304', 'SS 316', 'SS 410',
                  'MS IS 2062', 'C45', 'SAE 1040', 'SAE 8620',
                  'Aluminium 6061', 'Brass IS 319',
                  'Nylon', 'HDPE', 'PP', 'POM',
                ].map((grade, i) => (
                  <span key={i} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-white/8 text-white/80 border border-white/10 hover:bg-primary-light/20 hover:text-primary-light hover:border-primary-light/30 transition-all duration-300 cursor-default">
                    {grade}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          TESTIMONIALS
          ═══════════════════════════════════════════ */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-heading"
            >
              What Our <span className="text-primary">Clients Say</span>
            </motion.h2>
            <p className="section-subheading">
              Trusted by leading manufacturers and industrial companies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Rajesh Patel',
                company: 'Patel Engineering Pvt Ltd',
                rating: 5,
                text: 'Indus Tech has been our go-to manufacturer for precision gears and shafts for 5 years. Their tolerances are unmatched and delivery is always on time. Highly recommended for any critical machined components.',
              },
              {
                name: 'Suresh Sharma',
                company: 'Gujarat Textile Machinery Co.',
                rating: 5,
                text: 'We source all our textile loom components from Indus Tech. Their CNC machining quality is excellent and their local presence means we get parts within days, not weeks. A truly reliable partner.',
              },
              {
                name: 'Anand Desai',
                company: 'Ahmedabad Auto Parts Ltd',
                rating: 4,
                text: 'The forged transmission shafts we receive from Indus Tech are consistently high quality. Their QA lab reports are thorough and their team is always available for technical discussions.',
              },
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="card-light p-7 flex flex-col"
              >
                <Quote size={32} className="text-primary/50 mb-4" />
                <p className="text-text-secondary text-sm leading-relaxed flex-grow mb-6">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-border pt-5">
                  <StarRating rating={testimonial.rating} />
                  <p className="font-bold text-secondary mt-3">{testimonial.name}</p>
                  <p className="text-xs text-text-muted">{testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CTA SECTION
          ═══════════════════════════════════════════ */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9InJnYmEoMCwwLDAsMC4wMykiLz48L3N2Zz4=')] opacity-40"></div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6 font-heading">
            Need Parts Fabricated <span className="text-primary">Today?</span>
          </h2>
          <p className="text-lg text-text-secondary mb-10 max-w-2xl mx-auto">
            Submit a drawing for an instant quotation or visit our facility in GIDC. We're here to keep your production moving.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-industrial-orange text-base !px-8 !py-4 flex items-center justify-center gap-2 shadow-lg">
              Get an Instant Quote <ArrowRight size={20} />
            </Link>
            <Link to="/contact" className="btn-outline-orange !px-8 !py-4 flex items-center justify-center shadow-lg">
              Visit Our Unit
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
