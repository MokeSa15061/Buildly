import React from 'react';
import { motion } from 'framer-motion';
import { Box, Layers, Clock, Wand2, ShieldCheck, Ruler } from 'lucide-react';

const features = [
  {
    icon: Layers,
    title: "Generative Floorplans",
    desc: "Visualize 50+ layout variations in seconds. Our AI optimizes for light, flow, and structural constraints automatically."
  },
  {
    icon: Clock,
    title: "Smart Scheduling",
    desc: "Dynamic timelines that adjust in real-time. If a material is delayed, the system instantly re-routes labor to keep the project moving."
  },
  {
    icon: Box,
    title: "Predictive Supply Chain",
    desc: "We order materials before you know you need them. Our predictive models reduce downtime by an average of 40%."
  }
];

const Features: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 max-w-2xl">
          <h3 className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-3">Core Technology</h3>
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight">
            Intelligence applied to <br /> every square inch.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-3xl p-8 border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50"
            >
              {/* Border Gradient on Hover */}
              <div className="absolute inset-0 rounded-3xl ring-2 ring-transparent group-hover:ring-blue-500/5 transition-all duration-500" />
              
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 text-slate-900 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <f.icon className="w-6 h-6 stroke-[1.5]" />
              </div>
              
              <h4 className="text-xl font-semibold text-slate-900 mb-3">{f.title}</h4>
              <p className="text-slate-500 leading-relaxed text-sm">{f.desc}</p>
              
              {/* Subtle light effect inside card */}
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-gradient-to-br from-blue-50 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-8">
            <motion.div 
                whileHover={{ scale: 1.01 }}
                className="bg-slate-900 rounded-3xl p-10 text-white relative overflow-hidden flex flex-col justify-between min-h-[300px]"
            >
                <div className="relative z-10">
                    <Wand2 className="w-8 h-8 mb-6 text-blue-400" />
                    <h4 className="text-2xl font-semibold mb-2">Cost Certainty</h4>
                    <p className="text-slate-400 max-w-sm">No change orders. No surprises. The price we quote is the price you pay, guaranteed by our algorithm.</p>
                </div>
                {/* Abstract graphic */}
                <div className="absolute right-0 bottom-0 w-64 h-64 opacity-20">
                    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#3B82F6" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.2,-19.2,95.8,-5.2C93.4,8.9,81.8,22.1,70.8,33.4C59.8,44.7,49.4,54.1,37.6,60.8C25.8,67.5,12.6,71.5,-1.2,73.6C-15,75.7,-30,75.9,-42.6,69.7C-55.2,63.5,-65.4,50.9,-73.4,37C-81.4,23.1,-87.2,7.9,-85.2,-6.1C-83.2,-20.1,-73.4,-32.9,-62.4,-42.8C-51.4,-52.7,-39.2,-59.7,-27.1,-68.3C-15,-76.9,-3,-87.1,10.1,-88.7C23.2,-90.3,46.4,-83.2,44.7,-76.4Z" transform="translate(100 100)" />
                    </svg>
                </div>
            </motion.div>

             <motion.div 
                whileHover={{ scale: 1.01 }}
                className="bg-white border border-slate-200 rounded-3xl p-10 relative overflow-hidden flex flex-col justify-between min-h-[300px]"
            >
                <div className="relative z-10">
                    <Ruler className="w-8 h-8 mb-6 text-slate-900" />
                    <h4 className="text-2xl font-semibold mb-2 text-slate-900">Millimeter Precision</h4>
                    <p className="text-slate-500 max-w-sm">LiDAR scanning creates a digital twin of your home accurate to 2mm. Everything fits perfectly, the first time.</p>
                </div>
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Features;