import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, Minimize2, ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';

interface LivePreviewProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

const LivePreview: React.FC<LivePreviewProps> = ({ isOpen, onClose, children, title }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-6xl h-[85vh] bg-slate-900 rounded-xl shadow-2xl flex flex-col border border-slate-700 overflow-hidden"
          >
            {/* Browser Toolbar */}
            <div className="h-12 bg-slate-800 border-b border-slate-700 flex items-center px-4 gap-4 shrink-0">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 cursor-pointer hover:bg-red-400" onClick={onClose} />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              
              <div className="flex gap-4 text-slate-400">
                 <ArrowLeft size={16} />
                 <ArrowRight size={16} />
                 <RotateCcw size={16} />
              </div>

              <div className="flex-1 bg-slate-900 rounded-md h-8 flex items-center px-4 text-sm text-slate-400 font-mono">
                https://{title.toLowerCase().replace(/\s+/g, '-')}.demo.app
              </div>

              <button onClick={onClose} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {/* Viewport Content */}
            <div className="flex-1 overflow-auto bg-white relative">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LivePreview;
