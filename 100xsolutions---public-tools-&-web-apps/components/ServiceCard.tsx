import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Smartphone, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  index: number;
}

const iconMap: Record<string, React.ReactNode> = {
  custom: <Code2 className="w-8 h-8 text-blue-400" />,
  pwa: <Smartphone className="w-8 h-8 text-green-400" />,
  ecom: <ShoppingBag className="w-8 h-8 text-purple-400" />,
};

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="glass-panel p-8 rounded-2xl hover:bg-slate-800/50 transition-all duration-300 border-t border-slate-700"
    >
      <div className="mb-6 inline-flex items-center justify-center p-3 rounded-lg bg-slate-900 border border-slate-700">
        {iconMap[service.icon]}
      </div>
      <h3 className="text-2xl font-bold mb-3 text-white">{service.title}</h3>
      <p className="text-slate-400 mb-6 leading-relaxed">{service.description}</p>
      
      <ul className="space-y-3">
        {service.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default ServiceCard;
