import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { Project } from '../types';
import LivePreview from './LivePreview';
import { ECommerceDemo, DashboardDemo } from './DemoApps';

const projects: Project[] = [
  {
    id: '1',
    title: 'NeonMarket',
    category: 'E-commerce',
    description: 'A high-performance e-commerce PWA with offline capabilities and instant checkout.',
    imageUrl: 'https://picsum.photos/600/400?random=10',
    demoComponent: <ECommerceDemo />,
  },
  {
    id: '2',
    title: 'DataDash',
    category: 'Custom Web',
    description: 'Enterprise-grade analytics dashboard with real-time data visualization.',
    imageUrl: 'https://picsum.photos/600/400?random=20',
    demoComponent: <DashboardDemo />,
  },
  {
    id: '3',
    title: 'TravelWise',
    category: 'PWA',
    description: 'Travel companion app that works perfectly with spotty internet connections.',
    imageUrl: 'https://picsum.photos/600/400?random=30',
    demoComponent: <div className="p-10 text-center font-bold text-2xl text-slate-700">TravelWise App Demo (Similar to others)</div>,
  },
];

const Portfolio: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            Live Project Catalog
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Explore our deployed solutions. Click "Run Live" to open a simulated live environment of the application.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative rounded-xl overflow-hidden glass-panel border border-slate-800"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                
                {/* Category Badge */}
                <span className="absolute top-4 left-4 px-3 py-1 bg-blue-600/90 text-xs font-bold rounded-full text-white uppercase tracking-wider backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-6 line-clamp-2">
                  {project.description}
                </p>
                
                <button
                  onClick={() => setActiveProject(project)}
                  className="w-full py-3 bg-slate-800 hover:bg-primary text-white rounded-lg flex items-center justify-center gap-2 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                >
                  <Play size={18} className="fill-current" />
                  <span className="font-semibold">Run Live Demo</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Live Preview Modal */}
      <LivePreview 
        isOpen={!!activeProject} 
        onClose={() => setActiveProject(null)}
        title={activeProject?.title || 'Demo'}
      >
        {activeProject?.demoComponent}
      </LivePreview>
    </section>
  );
};

export default Portfolio;
