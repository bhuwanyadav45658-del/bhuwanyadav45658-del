import React from 'react';
import { motion } from 'framer-motion';
import { MousePointer2, Globe, Cpu, ChevronRight, Menu, X, Rocket, Layout, Database, Mail } from 'lucide-react';
import Hero3D from './components/Hero3D';
import ServiceCard from './components/ServiceCard';
import Portfolio from './components/Portfolio';
import { Service } from './types';

const services: Service[] = [
  {
    id: 'custom',
    title: 'Custom Web Development',
    description: 'Tailor-made web applications built with React, Node.js, and modern frameworks. We turn complex requirements into elegant, scalable code.',
    icon: 'custom',
    features: ['Single Page Applications (SPA)', 'SaaS Platforms', 'API Integration', 'Real-time Features'],
  },
  {
    id: 'pwa',
    title: 'Progressive Web Apps',
    description: 'Bridge the gap between web and mobile. Our PWAs offer offline functionality, push notifications, and app-like performance installable on any device.',
    icon: 'pwa',
    features: ['Offline Capable', 'Installable on iOS/Android', 'Push Notifications', 'Fast Load Times'],
  },
  {
    id: 'ecom',
    title: 'E-commerce Solutions',
    description: 'High-converting online stores with secure payment processing, inventory management, and intuitive user experiences.',
    icon: 'ecom',
    features: ['Custom Storefronts', 'Stripe/PayPal Integration', 'Admin Dashboards', 'SEO Optimized'],
  },
];

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-darker text-white overflow-hidden relative selection:bg-primary selection:text-white">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/10 bg-darker/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Rocket className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">100xSolutions</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Live Catalog</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="px-5 py-2.5 bg-white text-darker rounded-full hover:bg-slate-200 transition-colors font-semibold">
              Get Started
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ height: 0 }} 
            animate={{ height: 'auto' }} 
            className="md:hidden bg-darker border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4 text-center">
              <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#portfolio" onClick={() => setIsMenuOpen(false)}>Live Catalog</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-primary font-bold">Get Started</a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* 3D Background */}
        <Hero3D />
        
        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Rocket size={12} /> Next-Gen Tools & Solutions
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              We Build <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-accent">
                Digital Realities
              </span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl mb-8 leading-relaxed max-w-lg">
              Reality-based tools and expert web development services specializing in high-performance PWAs, custom web apps, and immersive e-commerce experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#portfolio" className="px-8 py-4 bg-primary hover:bg-blue-600 rounded-lg font-bold text-white transition-all flex items-center justify-center gap-2">
                View Live Catalog <ChevronRight size={18} />
              </a>
              <a href="#services" className="px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg font-bold text-white transition-all flex items-center justify-center">
                Our Services
              </a>
            </div>
          </motion.div>

          {/* Right side is intentionally left open for the 3D elements to shine */}
          <div className="hidden md:block h-full min-h-[500px]">
            {/* The Hero3D component fills the background, so this spacer just ensures layout balance */}
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <MousePointer2 size={16} />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-darker relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
             <h2 className="text-3xl md:text-5xl font-bold mb-4">Crafting the Web of Tomorrow</h2>
             <p className="text-slate-400">
               From simple websites to complex cloud ecosystems, we deliver pixel-perfect code and robust architecture.
             </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Features Banner */}
      <section className="py-20 border-y border-white/5 bg-slate-900/30 backdrop-blur relative z-10">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Uptime', value: '99.9%', icon: <Globe className="text-blue-500" /> },
            { label: 'Projects', value: '150+', icon: <Rocket className="text-purple-500" /> },
            { label: 'Optimization', value: '100%', icon: <Cpu className="text-green-500" /> },
            { label: 'Database', value: 'Secure', icon: <Database className="text-red-500" /> },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="mb-4 p-4 bg-slate-800/50 rounded-full">{stat.icon}</div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <Portfolio />

      {/* Contact / Footer CTA */}
      <section id="contact" className="py-24 relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 radial-gradient" />
        <div className="container mx-auto px-6 relative">
          <div className="glass-panel p-12 md:p-20 rounded-3xl text-center max-w-5xl mx-auto border border-white/10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to start your project?</h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Transform your business with a custom web solution. Let's discuss how we can build something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="px-10 py-5 bg-white text-darker text-lg font-bold rounded-xl hover:bg-slate-200 transition shadow-lg shadow-white/10">
                Book a Consultation
              </button>
              <div className="flex items-center gap-3 px-8 py-4 bg-slate-800/50 rounded-xl border border-white/10">
                 <Mail className="text-blue-400" />
                 <a href="mailto:contact@100xsolutions.live" className="text-lg font-semibold hover:text-blue-400 transition">
                   contact@100xsolutions.live
                 </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-darker relative z-10 text-slate-400 text-sm">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center">
               <Rocket className="text-white w-4 h-4" />
            </div>
            <span className="font-semibold text-white">100xSolutions</span>
          </div>
          <div className="flex gap-8 items-center">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
            <a href="mailto:contact@100xsolutions.live" className="flex items-center gap-2 text-white hover:text-primary transition">
              <Mail size={14} />
              <span>Contact Us</span>
            </a>
          </div>
          <div>
            &copy; 2024 100xSolutions. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;