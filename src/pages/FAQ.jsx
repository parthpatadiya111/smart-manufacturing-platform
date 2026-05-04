import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageSquare, Search } from 'lucide-react';
import PerspectiveCard from '../components/ui/PerspectiveCard';

const faqCategories = ['All', 'Capabilities', 'Quality', 'Logistics', 'Technical Specs'];

const faqs = [
  {
    cat: 'Capabilities',
    q: 'What are your core manufacturing capabilities and specialties?',
    a: 'IndusTech offers a comprehensive suite of precision engineering services including Multi-Axis CNC Turning and Milling, VMC Machining, Precision Sheet Metal Fabrication, Open & Closed Die Forging, Sand & Investment Casting, and Full Sub-Assembly. We specialize in both high-complexity low-volume prototypes and high-volume mass production for global industrial sectors.'
  },
  {
    cat: 'Capabilities',
    q: 'Do you offer design-for-manufacturability (DFM) support?',
    a: 'Yes. Our senior engineering team provides detailed DFM consultation at the inquiry stage to help optimize designs for cost-efficiency, material utilization, and production speed without compromising technical integrity.'
  },
  {
    cat: 'Capabilities',
    q: 'How do you handle rapid prototyping requests?',
    a: 'We have a dedicated "Pilot Line" for rapid prototyping. Depending on complexity and material availability, we can deliver First Article Inspection (FAI) samples within 7-10 business days for most machined or fabricated components.'
  },
  {
    cat: 'Capabilities',
    q: 'What is your facility capacity? Can you scale for large orders?',
    a: 'Our 50,000 sq ft facility operates 24/7 with over 40+ advanced CNC/VMC machine centers. This high-density production capacity, combined with our Cloud-ERP scheduling, allows us to scale rapidly from pilot runs to multi-thousand unit monthly commitments.'
  },
  {
    cat: 'Quality',
    q: 'What quality management certifications do you hold?',
    a: 'We are ISO 9001:2015 certified for Quality Management Systems. Additionally, our processes are compliant with IATF 16949 for automotive standards and we hold CE Marking certifications for engineering components exported to European markets.'
  },
  {
    cat: 'Quality',
    q: 'How do you ensure consistency throughout the production cycle?',
    a: 'We implement In-Process Inspection Reports (IPIR) at every workstation. Our QA lab utilizes high-precision metrology tools including a ZEISS Contura G2 CMM (Accuracy: ±0.002mm), surface roughness testers, and digital height masters for 100% verification of critical dimensions.'
  },
  {
    cat: 'Quality',
    q: 'Can you provide material traceability or inspection reports?',
    a: 'Absolutely. Every dispatch is accompanied by a full dossier including Mill Test Certificates (MTC) back to the heat number, Final Inspection Reports (FIR), and Certificates of Conformance (C of C) as required by international industrial standards.'
  },
  {
    cat: 'Quality',
    q: 'What is your process for handling non-conforming parts?',
    a: 'We maintain a strict "Zero-Defect" commitment. Any component identified as non-conforming during our 100% final inspection is immediately quarantined. We provide proactive RCA (Root Cause Analysis) and CAPA (Corrective and Preventive Action) reports and replace non-conforming parts at zero cost to the customer.'
  },
  {
    cat: 'Logistics',
    q: 'What are your minimum order quantity (MOQ) requirements?',
    a: 'We offer flexible MOQs tailored to the product type. For custom CNC/VMC machining, we accept as low as 10-25 pieces. For standard MS/SS pipes and structural sections, the MOQ is typically 500 Kg. We are highly supportive of small-batch R&D prototypes.'
  },
  {
    cat: 'Logistics',
    q: 'What are your typical lead times?',
    a: 'Standard stock items are dispatched within 3-5 days. Custom machining projects typically range from 14-21 days depending on secondary operations (Heat Treatment, Plating). We provide real-time lead time estimates during the RFQ process.'
  },
  {
    cat: 'Logistics',
    q: 'How do you handle expedited or rush production requests?',
    a: 'For breakdown or critical "Line-Stop" situations, we have a Rapid Response Protocol that allows for 24-hour machine priority and dedicated logistics support to minimize customer downtime.'
  },
  {
    cat: 'Logistics',
    q: 'What shipping and export documentation do you provide?',
    a: 'We are equipped for global logistics with ISPM 15 export packing (Anti-rust VCI protection). We handle all documentation including E-way Bills, Packing Lists, Certificates of Origin, and technical compliance dossiers for international customs.'
  },
  {
    cat: 'Logistics',
    q: 'What are your standard payment terms?',
    a: 'For new partners, terms are typically 30% advance and 70% against Performa Invoice/Dispatch. For established long-term contracts, we offer Net 30 to Net 45-day credit terms, subject to credit evaluation.'
  },
  {
    cat: 'Technical Specs',
    q: 'What CAD/CAM software and file formats do you support?',
    a: 'Our engineering desk utilizes SolidWorks (Part/Assembly), AutoCAD, and Mastercam for toolpath optimization. We accept files in .STEP, .IGES, .DXF, .DWG, and .X_Z Parasolid formats.'
  },
  {
    cat: 'Technical Specs',
    q: 'What manufacturing tolerances can you achieve?',
    a: 'We routinely achieve dimensional tolerances as tight as ±0.005mm (5 microns) on critical features. Our surface finish capabilities range down to 0.2 Ra (Micrometers) using high-precision grinding and specialized turning inserts.'
  },
  {
    cat: 'Technical Specs',
    q: 'What material grades do you regularly process?',
    a: 'We maintain a deep inventory of Case Hardening Steels (EN31, EN19, EN24, 20MnCr5), Stainless Steels (304, 316, 410), Aircraft-Grade Aluminium (6061, 7075), Phosphor Bronze, and advanced Engineering Plastics (Delrin/POM, PEEK, Nylon 66-GF).'
  },
  {
    cat: 'Technical Specs',
    q: 'Do you offer secondary surface treatments?',
    a: 'Yes. In coordination with our vetted partners, we provide Hard Chrome Plating, Zinc Plating (Trivalent/Hexavalent), Powder Coating (RAL Shades), Anodizing, Phosphating, and specialized Heat Treatments (Case Hardening, Gas Nitriding, Induction Hardening).'
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || faq.cat === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Premium White Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden bg-white border-b border-gray-100">
        {/* Subtle Background Patterns */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#0F766E 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-accent/5 to-transparent"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-primary uppercase bg-primary/10 rounded-full border border-primary/20">
              Support Center
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 text-secondary">
              Frequently Asked <span className="text-accent underline decoration-accent/30 underline-offset-8">Questions</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Find technical answers about our manufacturing capabilities, quality standards, and procurement processes.
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto relative group mb-10">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="text-text-muted group-focus-within:text-primary transition-colors" size={20} />
              </div>
              <input
                type="text"
                placeholder="Search for technical questions or material specs..."
                className="w-full pl-12 pr-4 py-4 bg-background border border-gray-200 rounded-2xl text-secondary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all shadow-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
              {faqCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border ${activeCategory === cat
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                    : 'bg-white text-secondary border-gray-200 hover:border-primary hover:text-primary hover:bg-primary/5'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <div className="max-w-4xl mx-auto px-4 mt-12 relative z-20">
        <div className="grid gap-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <PerspectiveCard key={i} tiltMax={3} glareOpacity={0.05} delay={i * 0.03}>
                  <div
                    className={`bg-white rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${isOpen ? 'border-primary shadow-xl ring-1 ring-primary/10' : 'border-gray-100 shadow-sm hover:border-primary/30 hover:shadow-md'
                      }`}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                  >
                    <div className="flex items-center justify-between p-5 gap-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen ? 'bg-primary text-white rotate-12' : 'bg-background text-primary'
                          }`}>
                          <HelpCircle size={20} />
                        </div>
                        <div className="text-left">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-primary/60 mb-1 block">{faq.cat}</span>
                          <h3 className={`font-bold transition-colors duration-300 ${isOpen ? 'text-primary' : 'text-secondary'}`}>
                            {faq.q}
                          </h3>
                        </div>
                      </div>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${isOpen ? 'bg-primary/10 text-primary rotate-180' : 'bg-gray-50 text-text-muted'
                        }`}>
                        <ChevronDown size={18} />
                      </div>
                    </div>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="px-6 pb-6 pt-2 ml-14">
                            <div className="p-4 bg-background rounded-xl border-l-4 border-primary">
                              <p className="text-text-secondary leading-relaxed font-body text-sm">
                                {faq.a}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </PerspectiveCard>
              );
            })
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
              <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto mb-4 text-text-muted">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">No matching questions found</h3>
              <p className="text-text-muted">Try using different keywords or another category.</p>
              <button
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                className="mt-6 text-primary font-semibold hover:underline"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 p-8 rounded-3xl bg-white text-secondary text-center shadow-xl border border-gray-100 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 pointer-events-none"></div>
          <div className="relative z-10">
            <MessageSquare className="mx-auto mb-6 text-primary" size={48} />
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">Still have questions?</h2>
            <p className="text-text-secondary mb-8 max-w-xl mx-auto font-body text-sm">
              Our technical engineering team is ready to provide detailed answers to your specific manufacturing requirements, material consultations, or lead time inquiries.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="btn-industrial-orange !px-8 !py-3">
                Contact Technical Team
              </button>
              <button className="btn-outline-dark !px-8 !py-3">
                Request a Callback
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQ;
