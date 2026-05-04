import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Star, Quote, MapPin } from 'lucide-react';
import PerspectiveCard from '../components/ui/PerspectiveCard';

const clientSectors = [
  {
    name: 'Automotive & Transport',
    clients: [
      { name: 'Ahmedabad Auto Parts Ltd', location: 'Ahmedabad, Gujarat' },
      { name: 'JK Motors & Pumps', location: 'Rajkot, Gujarat' },
      { name: 'Commercial Axles Inc.', location: 'Pune, Maharashtra' }
    ]
  },
  {
    name: 'Heavy Engineering & Mining',
    clients: [
      { name: 'Patel Engineering Pvt Ltd', location: 'Rajkot, Gujarat' },
      { name: 'Baroda Heavy Engg.', location: 'Vadodara, Gujarat' },
      { name: 'Mining Solutions India', location: 'Dhanbad, Jharkhand' }
    ]
  },
  {
    name: 'Aerospace & Defense',
    clients: [
      { name: 'AeroTech Systems', location: 'Bangalore, Karnataka' },
      { name: 'Defense Components Ltd', location: 'Hyderabad, Telangana' },
      { name: 'Precision Flight Parts', location: 'Nagpur, MH' }
    ]
  },
  {
    name: 'Medical & Healthcare',
    clients: [
      { name: 'MediTools Surgical', location: 'Mumbai, Maharashtra' },
      { name: 'OrthoImplants Gujarat', location: 'Ahmedabad, Gujarat' },
      { name: 'LifeCare Devices', location: 'Surat, Gujarat' }
    ]
  }
];

const testimonials = [
  { name: 'Rajesh Patel', company: 'Patel Engineering', text: 'Indus Tech has been our trusted partner for precision gears. Their quality and turnaround time is unmatched in the region.', rating: 5 },
  { name: 'Suresh Sharma', company: 'Gujarat Textile Co.', text: 'Reliable quality, fair pricing, and excellent communication. We have been ordering from them for over 3 years.', rating: 5 },
  { name: 'Anand Desai', company: 'Ahmedabad Auto Parts', text: 'Their forged transmission shafts meet our stringent automotive quality norms. Great QA lab reports every time.', rating: 4 },
];

const Clients = () => {
  return (
    <div className="min-h-screen pt-20 bg-background">
      <section className="bg-white py-16 px-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary">Our <span className="text-accent">Clients</span></h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Trusted by leading manufacturers and industrial companies across India</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Client Grid */}
        {/* Sector-wise Clients */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold text-secondary text-center mb-12 font-heading">Sectors We <span className="text-gradient-orange">Serve</span></h2>
          <div className="space-y-12">
            {clientSectors.map((sector, si) => (
              <div key={si} className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-0.5 flex-grow bg-border"></div>
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary bg-background px-4 whitespace-nowrap">{sector.name}</h3>
                  <div className="h-0.5 flex-grow bg-border"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {sector.clients.map((client, ci) => (
                    <div key={ci} className="group">
                      <PerspectiveCard tiltMax={10} glareOpacity={0.1} delay={ci * 0.05}>
                        <div className="bg-white rounded-[2rem] p-6 border border-border shadow-sm h-full hover:border-primary/30 transition-all">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-sm">
                              <Building2 size={20} className="!text-white" />
                            </div>
                            <div>
                              <h4 className="font-bold text-secondary text-sm group-hover:text-primary transition-colors">{client.name}</h4>
                              <p className="text-[10px] text-text-muted flex items-center gap-1.5 mt-1 uppercase tracking-wider font-bold"><MapPin size={10} className="text-primary" />{client.location}</p>
                            </div>
                          </div>
                        </div>
                      </PerspectiveCard>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h2 className="text-2xl font-bold text-secondary text-center mb-8 font-heading">Client <span className="text-gradient-orange">Testimonials</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="group">
                <PerspectiveCard tiltMax={8} glareOpacity={0.08} delay={i * 0.1}>
                  <div className="bg-white rounded-3xl p-8 border border-border flex flex-col shadow-sm h-full">
                    <Quote size={28} className="text-primary/20 mb-3" />
                    <p className="text-text-secondary text-sm leading-relaxed flex-grow mb-4 italic">"{t.text}"</p>
                    <div className="border-t border-border pt-4">
                      <div className="flex gap-0.5 mb-2">
                        {[...Array(5)].map((_, j) => <Star key={j} size={14} className={j < t.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'} />)}
                      </div>
                      <p className="font-bold text-secondary text-base">{t.name}</p>
                      <p className="text-text-muted text-xs font-medium">{t.company}</p>
                    </div>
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

export default Clients;
