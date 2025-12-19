import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ValuePromise: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" ref={ref} className="py-24 md:py-32 border-t border-slate-100 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        
        <div>
           <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-6"
          >
            The precision of code. <br/>
            <span className="text-slate-400">The warmth of home.</span>
          </motion.h2>
          
          <motion.div
             initial={{ opacity: 0 }}
             animate={isInView ? { opacity: 1 } : {}}
             transition={{ delay: 0.4, duration: 0.8 }}
             className="prose prose-lg text-slate-500"
          >
            <p className="mb-6">
              Traditional renovation is broken. Unforeseen costs, endless delays, and miscommunication are the industry standard. We rebuilt the process from the ground up using generative design and logistical algorithms.
            </p>
            <p>
              Our AI analyzes thousands of data points—from material lead times to structural integrity probabilities—to give you a plan that actually works.
            </p>
          </motion.div>
        </div>

        <div className="relative h-[400px] md:h-[500px] w-full bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 shadow-sm group">
            {/* Simulated UI of the AI Scanner */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="absolute inset-4 bg-white rounded-xl shadow-lg overflow-hidden flex flex-col"
            >
                <div className="h-10 border-b border-slate-100 flex items-center px-4 gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                    <div className="ml-auto text-[10px] font-mono text-slate-400">ANALYSIS_MODE_ACTIVE</div>
                </div>
                <div className="flex-1 relative bg-slate-50">
                    <img 
                        src="https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                        alt="Clean interior" 
                        className="w-full h-full object-cover grayscale opacity-80"
                    />
                    
                    {/* Overlay Graphics */}
                    <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-blue-500/30 bg-blue-500/5 rounded-lg flex items-center justify-center backdrop-blur-[1px]">
                         <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping absolute" />
                         <span className="text-[10px] font-mono text-blue-600 bg-white/80 px-1 rounded absolute -top-2 left-2">Load Bearing</span>
                    </div>

                    <div className="absolute bottom-1/3 right-1/4 w-40 h-24 border border-emerald-500/30 bg-emerald-500/5 rounded-lg flex items-center justify-center backdrop-blur-[1px]">
                         <span className="text-[10px] font-mono text-emerald-600 bg-white/80 px-1 rounded absolute -top-2 left-2">Plumbing Route</span>
                    </div>

                    {/* Scan Line */}
                    <motion.div 
                        animate={{ top: ['0%', '100%', '0%'] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 right-0 h-[1px] bg-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.5)] z-10"
                    />
                </div>
                
                <div className="h-16 border-t border-slate-100 p-4 flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase text-slate-400 tracking-wider">Estimated Cost</span>
                        <span className="font-mono text-sm font-semibold text-slate-900">$24,500.00</span>
                    </div>
                    <div className="flex flex-col text-right">
                        <span className="text-[10px] uppercase text-slate-400 tracking-wider">Timeline Accuracy</span>
                        <span className="font-mono text-sm font-semibold text-emerald-600">98.4%</span>
                    </div>
                </div>
            </motion.div>
        </div>

      </div>
    </section>
  );
};

export default ValuePromise;