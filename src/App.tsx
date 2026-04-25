/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  MapPin, 
  ArrowRight, 
  CheckCircle,
  Menu,
  X,
  ExternalLink,
  Briefcase
} from 'lucide-react';
import { PROJECTS, SERVICES, EXPERTISE_BADGES } from './constants';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen transition-colors duration-500 bg-high-bg text-high-text">
      {/* Navigation */}
      <nav className="fixed w-full z-50 transition-all duration-300 bg-high-bg/80 backdrop-blur-md border-b border-high-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-high-accent rounded-sm flex items-center justify-center font-sans font-black text-white text-lg">
              O.
            </div>
            <span className="font-sans font-black text-xl tracking-tighter">OLONILU</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['About', 'Projects', 'Services', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-[11px] uppercase tracking-widest font-bold text-high-muted hover:text-high-accent transition-colors"
              >
                {item}
              </a>
            ))}
            <a 
              href="#contact"
              className="bg-high-accent text-white px-4 py-2 rounded-sm text-[11px] font-black uppercase tracking-wider hover:opacity-90 transition-all border border-high-accent"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden items-center gap-4">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-high-bg border-b border-high-border"
            >
              <div className="flex flex-col p-6 gap-4">
                {['About', 'Projects', 'Services', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium p-2"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-12 md:pt-40 md:pb-24 border-b border-high-border px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-2 py-1 rounded-sm bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest mb-6 border border-emerald-500/20">
                <span className="status-dot" />
                Available for Projects
              </div>
              <h1 className="font-sans text-5xl md:text-6xl font-black leading-[1] mb-6 tracking-tighter">
                Multi-entrepreneur & <span className="text-high-accent">Web Developer.</span>
              </h1>
              <p className="text-sm md:text-base text-high-muted max-w-xl mb-10 leading-relaxed font-medium">
                Based in Nigeria. Building high-performance, high-density practical solutions for African commerce and global markets. Merging business logic with high-fidelity code.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#projects" className="px-6 py-3 bg-high-accent text-white rounded-sm text-[11px] font-black uppercase tracking-widest hover:opacity-90 transition-all flex items-center gap-2">
                  Portfolio <ArrowRight size={14} />
                </a>
                <a href="#contact" className="px-6 py-3 rounded-sm text-[11px] font-black uppercase tracking-widest border border-high-border hover:bg-high-surface transition-all">
                  Contact
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative hidden md:block"
            >
              <div className="aspect-square relative group">
                <div className="absolute inset-0 bg-high-accent rounded-sm rotate-2 scale-102 opacity-10 group-hover:rotate-4 transition-transform" />
                <div className="relative aspect-square dense-card overflow-hidden border border-high-border">
                  <img 
                    src="https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&q=80&w=800" 
                    alt="Olonilu" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-high-bg to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-high-text font-sans font-black text-lg">Olonilu.</p>
                        <p className="text-high-accent text-[9px] font-black uppercase tracking-[0.2em]">Founder & Developer</p>
                      </div>
                      <div className="px-2 py-0.5 border border-high-border text-[9px] font-mono text-high-muted bg-high-surface">
                        ID: 001NGA
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 px-6 border-b border-high-border">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
            <motion.div 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -20 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-sans font-black tracking-tighter uppercase">Experience.</h2>
              <div className="space-y-4 text-high-muted text-sm leading-relaxed">
                <p>
                  Specializing in **High-Density Commerce Logic**. My background as a cosmetics retailer informed my transition into full-stack engineering, where I build high-fidelity inventory and financial tools.
                </p>
                <p>
                  Currently balancing **Cashew Arbitrage** with **Quantitative Trading Systems**. Every project is an exercise in functional efficiency and African market optimization.
                </p>
              </div>
              
              <div className="pt-6 grid grid-cols-2 gap-6 border-t border-high-border">
                <div>
                  <h4 className="text-high-accent font-mono font-black text-xl mb-1 uppercase tracking-tighter tracking-widest">Practicality</h4>
                  <p className="text-[10px] text-high-muted uppercase tracking-widest font-black">Core Metric</p>
                </div>
                <div>
                  <h4 className="text-emerald-500 font-mono font-black text-xl mb-1 uppercase tracking-tighter tracking-widest">Reliability</h4>
                  <p className="text-[10px] text-high-muted uppercase tracking-widest font-black">System Uptime</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              className="dense-card p-8 space-y-8"
            >
              <h3 className="text-sm font-sans font-black uppercase tracking-widest border-b border-high-border pb-4">Stack & Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {EXPERTISE_BADGES.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-2 py-1 border border-high-border text-[10px] font-mono font-medium hover:border-high-accent transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <div className="space-y-4 pt-4">
                {[
                  { label: 'Business Management', desc: 'Retail, Supply Chain, Inventory', color: 'bg-high-accent' },
                  { label: 'Trading Systems', desc: 'Crypto Bots, Arbitrage Algorithms', color: 'bg-emerald-500' },
                  { label: 'Web Architecture', desc: 'React, Node, NoSQL, Cloud', color: 'bg-blue-500' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start group">
                    <div className={`w-1 h-8 ${item.color} mt-1`} />
                    <div>
                      <h5 className="font-sans font-black text-xs uppercase tracking-tight">{item.label}</h5>
                      <p className="text-[11px] text-high-muted lowercase font-mono">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-high-border pb-8">
              <div>
                <p className="text-high-accent font-black uppercase tracking-[0.3em] text-[10px] mb-2">Portfolio</p>
                <h2 className="text-3xl font-sans font-black tracking-tighter uppercase">Selected Work.</h2>
              </div>
              <p className="text-high-muted max-w-xs text-xs lowercase font-mono">
                Practical tools for inventory, finance, and trading. High-density data management.
              </p>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {PROJECTS.map((project) => (
                <motion.div 
                  key={project.id}
                  variants={itemVariants}
                  className="group"
                >
                  <div className="h-full dense-card p-6 flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-10 h-10 border border-high-border bg-high-surface flex items-center justify-center">
                        <project.icon className="text-high-accent" size={20} />
                      </div>
                      <div className="text-[10px] font-mono text-emerald-500 lowercase">
                        live_system_v2
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-sm font-sans font-black uppercase mb-1 tracking-tight group-hover:text-high-accent transition-colors">{project.name}</h3>
                      <p className="text-[10px] text-high-accent font-mono lowercase mb-4 tracking-tighter">{project.tagline}</p>
                      <p className="text-high-muted text-xs leading-relaxed mb-6 font-medium">
                        {project.description}
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map(t => (
                          <span key={t} className="text-[9px] font-mono text-high-muted bg-white/5 border border-high-border px-1.5 pt-0.5">
                            {t}
                          </span>
                        ))}
                      </div>
                      <button className="w-full py-2 bg-high-border text-white hover:bg-high-accent transition-all text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                        Details <ExternalLink size={12} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-16 px-6 bg-white/2 border-y border-high-border">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-sans font-black tracking-tighter uppercase mb-12 text-center">Core Services.</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((service, index) => (
                <motion.div 
                  key={index}
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 10 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 dense-card group"
                >
                  <div className="w-10 h-10 bg-high-accent/10 border border-high-accent/20 flex items-center justify-center mb-6">
                    <service.icon className="text-high-accent" size={18} />
                  </div>
                  <h3 className="text-xs font-sans font-black uppercase mb-3 tracking-widest">{service.title}</h3>
                  <p className="text-high-muted text-[11px] leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <div className="pt-4 border-t border-high-border">
                    <p className="text-[9px] uppercase font-black text-high-accent mb-1 tracking-tighter">Ideal Client</p>
                    <p className="text-[10px] italic text-high-muted font-mono lowercase">{service.client}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="dense-card overflow-hidden grid md:grid-cols-5">
              <div className="md:col-span-2 bg-high-accent p-10 text-white flex flex-col justify-between">
                <div>
                  <h2 className="text-3xl font-sans font-black tracking-tight mb-6">Direct Reach.</h2>
                  <p className="text-sm font-medium mb-12 opacity-90 leading-relaxed uppercase tracking-tighter">
                    Available for high-fidelity engineering projects — Remote or Nigeria based.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 group">
                      <div className="p-2 border border-white/20 group-hover:bg-white/10"><Mail size={16} /></div>
                      <p className="text-[10px] font-mono lowercase truncate">olonilujuwon@gmail.com</p>
                    </div>
                    <div className="flex items-center gap-4 group">
                      <div className="p-2 border border-white/20 group-hover:bg-white/10"><MapPin size={16} /></div>
                      <p className="text-[10px] font-mono lowercase">NG_LGS_01</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-10">
                  <a href="#" className="p-2 border border-white/20 hover:bg-white/10 transition-colors"><Github size={16} /></a>
                  <a href="#" className="p-2 border border-white/20 hover:bg-white/10 transition-colors"><Linkedin size={16} /></a>
                  <a href="#" className="p-2 border border-white/20 hover:bg-white/10 transition-colors"><Twitter size={16} /></a>
                </div>
              </div>

              <div className="md:col-span-3 p-10 bg-high-surface">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input type="text" className="w-full p-3 bg-high-bg border border-high-border text-xs font-mono focus:border-high-accent outline-none" placeholder="Name." />
                    <input type="email" className="w-full p-3 bg-high-bg border border-high-border text-xs font-mono focus:border-high-accent outline-none" placeholder="Email@addr." />
                  </div>
                  <input type="text" className="w-full p-3 bg-high-bg border border-high-border text-xs font-mono focus:border-high-accent outline-none" placeholder="Subject/ID." />
                  <textarea rows={4} className="w-full p-3 bg-high-bg border border-high-border text-xs font-mono focus:border-high-accent outline-none resize-none" placeholder="Project_inquiry_payload..." />
                  <button className="w-full py-3 bg-high-accent text-white font-black uppercase tracking-[0.2em] text-[11px] hover:opacity-90">
                    Execute Connection
                  </button>
                  <div className="flex items-center justify-center gap-2 opacity-30 mt-4">
                    <span className="status-dot scale-75" />
                    <p className="text-[9px] font-mono lowercase">response_latency: &lt;48h</p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t border-high-border px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
             <div className="w-6 h-6 bg-high-accent rounded-sm flex items-center justify-center font-sans font-black text-white text-xs">O.</div>
             <span className="font-sans font-black tracking-tighter text-sm">OLONILU.STUDIO</span>
          </div>
          <p className="text-high-muted font-mono text-[9px] uppercase tracking-widest">
            © {new Date().getFullYear()} — Built for African & Global Markets — v4.2.4
          </p>
          <div className="flex gap-6 text-high-muted font-mono text-[9px] uppercase">
            <a href="#" className="hover:text-high-accent transition-colors">Privacy.sys</a>
            <a href="#" className="hover:text-high-accent transition-colors">Terms.cfg</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
