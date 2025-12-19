import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-slate-50 mb-8">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-500">About Buildly</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-semibold tracking-tighter text-slate-900 leading-[1.1] mb-12">
            We believe renovation should be as precise as the code that runs our world.
          </h1>

          <div className="prose prose-lg text-slate-500 mb-16">
            <p>
              Founded in Sarajevo, Buildly emerged from a simple frustration: why is the construction industry still operating like it's 1950? In an era of autonomous vehicles and quantum computing, homeowners were still dealing with handwritten estimates and "guesstimated" timelines.
            </p>
            <p>
              Our team consists of architects, structural engineers, and software developers working in unison. We don't just hire contractors; we build the operating system that they work on.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-slate-100">
            {[
                { label: "Founded", value: "2022" },
                { label: "Location", value: "Sarajevo, BA" },
                { label: "Team", value: "12" },
                { label: "Patents", value: "2" },
            ].map((stat, i) => (
                <div key={i}>
                    <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                    <div className="text-xs uppercase tracking-wider text-slate-400">{stat.label}</div>
                </div>
            ))}
        </div>
        
        <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Our Mission</h2>
            <p className="text-slate-500 leading-relaxed max-w-2xl">
                To eliminate the uncertainty of physical construction through digital twin technology, bringing transparency, accountability, and aesthetic excellence to every home in Bosnia and Herzegovina.
            </p>
        </div>
      </div>
    </div>
  );
};

export default About;