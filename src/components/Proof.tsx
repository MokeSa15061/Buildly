import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "I was terrified of renovating after a horror story with my last contractor. This was... boringly efficient. In the best way possible.",
    author: "Sarah Jenkins",
    role: "Kitchen Remodel",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    quote: "The AI suggested a layout I never would have thought of, moving a non-load bearing wall to double our cabinet space. Genius.",
    author: "Michael Chen",
    role: "Full Home Renovation",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    quote: "Finished 3 days early. Under budget. The daily digital updates kept me sane. It feels like the future of construction.",
    author: "Elena Rodriguez",
    role: "Bathroom & Master Suite",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  }
];

const Proof: React.FC = () => {
  return (
    <section className="py-24 border-t border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-4">
            Trusted by homeowners who <br/> value their sanity.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-col h-full justify-between p-8 rounded-2xl bg-slate-50 border border-slate-100/50 hover:border-slate-200 transition-colors"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-lg text-slate-800 font-medium leading-relaxed mb-8">"{t.quote}"</p>
              </div>
              
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.author} className="w-10 h-10 rounded-full object-cover grayscale" />
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{t.author}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Strip */}
        <div className="mt-20 pt-10 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
                <div className="text-3xl font-bold text-slate-900 mb-1">240+</div>
                <div className="text-xs uppercase tracking-wider text-slate-500">Projects Completed</div>
            </div>
            <div>
                <div className="text-3xl font-bold text-slate-900 mb-1">15%</div>
                <div className="text-xs uppercase tracking-wider text-slate-500">Avg Cost Savings</div>
            </div>
            <div>
                <div className="text-3xl font-bold text-slate-900 mb-1">4.9</div>
                <div className="text-xs uppercase tracking-wider text-slate-500">Customer Rating</div>
            </div>
            <div>
                <div className="text-3xl font-bold text-slate-900 mb-1">100%</div>
                <div className="text-xs uppercase tracking-wider text-slate-500">Permit Approval</div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Proof;