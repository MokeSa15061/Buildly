import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface HeroProps {
  onStartProject: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartProject }) => {
  const scrollToContent = () => {
    const element = document.getElementById('how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-white/50 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-500">Buildly Intelligence v1.0</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold tracking-tighter text-slate-900 leading-[0.95] mb-8">
            Renovate <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 animate-gradient-x">
              without chaos.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-500 max-w-2xl font-normal leading-relaxed text-balance">
            We use predictive AI modeling to eliminate delays, lock in budgets, and design your perfect space before the first hammer swings.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center gap-6">
            <button 
              onClick={onStartProject}
              className="group relative px-8 py-4 bg-slate-900 text-white rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
              <span className="relative font-medium flex items-center gap-2">
                Start Your Project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            
            <button 
              onClick={scrollToContent}
              className="text-slate-500 hover:text-slate-900 font-medium transition-colors flex items-center gap-2 group"
            >
              See How It Works 
              <span className="w-6 h-6 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-slate-100 transition-colors">
                <ChevronDown className="w-3 h-3" />
              </span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Abstract Parallax Shape */}
      <motion.div 
        className="absolute top-1/4 right-0 md:-right-20 w-96 h-96 bg-gradient-to-br from-blue-50 to-transparent rounded-full blur-3xl opacity-60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6, y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default Hero;