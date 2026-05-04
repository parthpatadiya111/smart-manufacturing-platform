import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, MessageSquare, Building2, Globe, ShieldCheck } from 'lucide-react';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', message: '', inquiryType: 'General Inquiry'
  });
  const [status, setStatus] = useState('');

  const handleChange = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await axios.post('http://localhost:5000/api/inquiries', formData);
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', company: '', message: '', inquiryType: 'General Inquiry' });
    } catch (error) {
      console.error('Error submitting form', error);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-background selection:bg-primary/30">
      {/* Header Section */}
      <section className="bg-white py-20 px-4 relative overflow-hidden border-b border-gray-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.05),transparent)]"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Get In Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold font-heading mb-6 text-primary"
          >
            Partner With <span className="text-accent">Excellence</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto"
          >
            Ready to scale your production? Our engineering team is here to discuss your custom manufacturing requirements.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-12">

          {/* Left: Contact Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {[
                { icon: <Phone size={22} />, title: 'Call Us Directly', detail: '+91 98765 43210', sub: 'Project Engineering Support', color: 'text-primary' },
                { icon: <Mail size={22} />, title: 'Email Our Sales Team', detail: 'sales@industech.example.com', sub: 'Response within 12 business hours', color: 'text-primary' },
                { icon: <MapPin size={22} />, title: 'Visit Our Facility', detail: 'Phase-IV, GIDC Vatva', sub: 'Ahmedabad, Gujarat 382445', color: 'text-primary' },
                { icon: <Clock size={22} />, title: 'Production Hours', detail: 'Mon – Sat: 24/7 Operations', sub: 'Office: 9 AM - 7 PM IST', color: 'text-primary' },
              ].map((info, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-3xl p-6 border border-border shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center !text-white shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-secondary text-sm mb-1">{info.title}</h3>
                      <p className="text-secondary text-base font-bold">{info.detail}</p>
                      <p className="text-text-muted text-xs mt-1">{info.sub}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Industrial Markers */}
            <div className="bg-secondary rounded-[2.5rem] p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full"></div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10 font-heading">
                <ShieldCheck className="text-primary" /> Global Compliance
              </h3>
              <div className="space-y-4 relative z-10">
                {[
                  { label: 'ISO 9001:2015 Certified', icon: <CheckCircle2 size={16} className="text-primary" /> },
                  { label: 'Zero-Defect Commitment', icon: <CheckCircle2 size={16} className="text-primary" /> },
                  { label: 'Live Prototyping Support', icon: <CheckCircle2 size={16} className="text-primary" /> },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-white/70">
                    {item.icon} {item.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Map Frame */}
            <div className="rounded-[2.5rem] overflow-hidden border border-border shadow-2xl h-64 relative group">
              <div className="absolute inset-0 bg-secondary/10 group-hover:bg-transparent transition-colors duration-500 pointer-events-none"></div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14690.875323212876!2d72.63234!3d22.9842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e86095535ebdb%3A0xc3b5ed1130634fe7!2sVatva%20GIDC%20Phase%204!5e0!3m2!1sen!2sin!4v1709400000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Indus Tech Location"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-secondary rounded-[3rem] p-8 md:p-14 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full"></div>

              {status === 'success' ? (
                <div className="text-center py-20 relative z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-8"
                  >
                    <CheckCircle2 size={48} className="text-primary" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-4">Inquiry Submitted!</h3>
                  <p className="text-white/60 text-lg mb-10 max-w-sm mx-auto">Our engineering desk will review your requirements and reach out within 12 business hours.</p>
                  <button onClick={() => setStatus('')} className="bg-primary text-white px-10 py-4 rounded-2xl font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-primary/20">Send Another Message</button>
                </div>
              ) : (
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-12">
                    <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center">
                      <MessageSquare size={28} className="!text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold !text-white font-heading leading-tight">Start a <span className="!text-white italic">Discussion</span></h2>
                      <p className="!text-white/60 text-sm mt-1 uppercase tracking-widest font-bold">Secure Inquiry Portal</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-white/50 uppercase ml-1">Full Name</label>
                        <input
                          required type="text" value={formData.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 focus:bg-white/20 transition-all placeholder:text-white/30"
                          placeholder="Ex: Rajesh Patel"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-white/50 uppercase ml-1">Email Address</label>
                        <input
                          required type="email" value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 focus:bg-white/20 transition-all placeholder:text-white/30"
                          placeholder="name@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-white/50 uppercase ml-1">Company Name</label>
                        <input
                          type="text" value={formData.company}
                          onChange={(e) => handleChange('company', e.target.value)}
                          className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 focus:bg-white/20 transition-all placeholder:text-white/30"
                          placeholder="Steel Works Ltd"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-white/50 uppercase ml-1">Inquiry Type</label>
                        <select
                          value={formData.inquiryType}
                          onChange={(e) => handleChange('inquiryType', e.target.value)}
                          className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 focus:bg-white/20 transition-all"
                        >
                          <option className="bg-secondary">CNC Machining Quote</option>
                          <option className="bg-secondary">Prototype Development</option>
                          <option className="bg-secondary">Bulk Casting/Forging</option>
                          <option className="bg-secondary">Technical Inquiry</option>
                          <option className="bg-secondary">Factory Visit Request</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-white/50 uppercase ml-1">Project Requirements</label>
                      <textarea
                        required rows={5} value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 focus:bg-white/20 transition-all resize-none placeholder:text-white/30"
                        placeholder="Describe your manufacturing needs, material specs, and estimated volumes..."
                      />
                    </div>

                    {status === 'error' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-3">
                        <ShieldCheck size={18} /> Connection timeout. Please reach us via phone or email directly.
                      </motion.div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full bg-primary text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-orange-600 transition-all group shadow-xl shadow-primary/20 disabled:opacity-50"
                    >
                      {status === 'sending' ? (
                        'Processing Inquiry...'
                      ) : (
                        <>Submit Technical Inquiry <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                      )}
                    </button>
                    <p className="text-center text-[10px] text-white/30 uppercase tracking-[0.2em] mt-4 font-bold">Secure End-to-End Encryption Enabled</p>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
