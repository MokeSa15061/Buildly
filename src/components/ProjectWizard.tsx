import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Home, Bath, ChefHat, Hammer, CheckCircle2, Loader2, ArrowRight, MapPin } from 'lucide-react';

interface ProjectWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProjectWizard: React.FC<ProjectWizardProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [projectType, setProjectType] = useState<string | null>(null);

  // Reset state when opening
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setLoadingProgress(0);
      setProjectType(null);
    }
  }, [isOpen]);

  // Handle fake AI loading sequence
  useEffect(() => {
    if (step === 3) {
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep(4), 500);
            return 100;
          }
          // Non-linear progress for realism
          const increment = Math.random() * 15;
          return Math.min(prev + increment, 100);
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleTypeSelect = (type: string) => {
    setProjectType(type);
    setStep(2);
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden relative"
            >
              {/* Close Button */}
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors z-10"
              >
                <X className="w-4 h-4 text-slate-500" />
              </button>

              {/* Progress Bar */}
              <div className="h-1 bg-slate-100 w-full">
                <motion.div 
                  className="h-full bg-blue-600"
                  initial={{ width: '0%' }}
                  animate={{ width: `${(step / 4) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              <div className="p-8 md:p-10 min-h-[400px] flex flex-col">
                
                {/* Step 1: Project Type */}
                {step === 1 && (
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">What are we building?</h3>
                    <p className="text-slate-500 mb-8">Select the space you'd like to analyze.</p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { id: 'kitchen', icon: ChefHat, label: 'Kitchen' },
                        { id: 'bath', icon: Bath, label: 'Bathroom' },
                        { id: 'full', icon: Home, label: 'Full Home' },
                        { id: 'other', icon: Hammer, label: 'Add/Remodel' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => handleTypeSelect(item.id)}
                          className="flex flex-col items-center justify-center p-6 border border-slate-200 rounded-2xl hover:border-blue-500 hover:bg-blue-50/50 transition-all group"
                        >
                          <item.icon className="w-8 h-8 mb-3 text-slate-400 group-hover:text-blue-600 transition-colors" />
                          <span className="font-medium text-slate-700 group-hover:text-blue-700">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Address */}
                {step === 2 && (
                  <form onSubmit={handleAddressSubmit} className="flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Where is the property?</h3>
                    <p className="text-slate-500 mb-8">We use public records to preload structural data.</p>
                    
                    <div className="flex-1 flex flex-col justify-center">
                        <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <input 
                                type="text" 
                                placeholder="Enter address or zip code"
                                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-lg"
                                required
                                autoFocus
                            />
                        </div>
                    </div>

                    <button 
                        type="submit"
                        className="w-full py-4 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 mt-auto"
                    >
                        Start Analysis <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}

                {/* Step 3: Loading */}
                {step === 3 && (
                  <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <div className="w-20 h-20 relative mb-8">
                        <svg className="animate-spin w-full h-full text-slate-200" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-blue-600">
                            {Math.round(loadingProgress)}%
                        </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Analyzing Structural Data</h3>
                    <div className="h-6 overflow-hidden relative w-full max-w-xs">
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={loadingProgress < 30 ? 1 : loadingProgress < 70 ? 2 : 3}
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -20, opacity: 0 }}
                                className="text-sm text-slate-500 absolute w-full"
                            >
                                {loadingProgress < 30 && "Fetching zoning permits..."}
                                {loadingProgress >= 30 && loadingProgress < 70 && "Calculating material lead times..."}
                                {loadingProgress >= 70 && "Generating layout permutations..."}
                            </motion.p>
                        </AnimatePresence>
                    </div>
                  </div>
                )}

                {/* Step 4: Success/Email */}
                {step === 4 && (
                  <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle2 className="w-8 h-8" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Analysis Complete</h3>
                    <p className="text-slate-500 mb-8 max-w-xs mx-auto">
                        We've generated 3 preliminary layouts for your {projectType}. Where should we send them?
                    </p>

                    <form className="w-full" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
                        <input 
                            type="email" 
                            placeholder="name@example.com"
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all mb-4"
                            required
                        />
                        <button 
                            type="submit"
                            className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
                        >
                            Unlock My Report
                        </button>
                    </form>
                    <button onClick={onClose} className="mt-4 text-xs text-slate-400 hover:text-slate-600">
                        No thanks, just browsing
                    </button>
                  </div>
                )}

              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectWizard;