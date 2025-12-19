import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CTAProps {
  onStartAssessment: () => void;
}

const CTA: React.FC<CTAProps> = ({ onStartAssessment }) => {
  return (
    <section className="py-24 px-6 bg-slate-50 border-t border-slate-100">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6">
            Ready to build smart?
          </h2>
          <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
            Get a preliminary AI-generated estimate and layout options in under 24 hours. No cost, no obligation.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <button 
                onClick={onStartAssessment}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-500/30 flex items-center justify-center gap-2 group"
              >
              Start Free Assessment <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
             <Link 
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-full font-medium hover:bg-slate-50 transition-colors flex items-center justify-center"
             >
              Talk to an Expert
            </Link>
          </div>

          <p className="mt-8 text-xs text-slate-400">
            Limited availability for Q4 2024. <br className="md:hidden"/> Priority given to full home renovations.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;