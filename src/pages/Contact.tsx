import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Contact Info */}
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter text-slate-900 mb-8">
            Get in touch.
          </h1>
          <p className="text-xl text-slate-500 mb-12">
            Whether you have a specific project in mind or just want to understand how our AI process works, we're here to help.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-900 shrink-0">
                    <Mail className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-semibold text-slate-900">Email</h3>
                    <a href="mailto:marko.juric@example.com" className="text-slate-500 hover:text-blue-600 transition-colors">marko.juric@example.com</a>
                </div>
            </div>

             <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-900 shrink-0">
                    <Phone className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-semibold text-slate-900">Phone</h3>
                    <a href="tel:+38761234567" className="text-slate-500 hover:text-blue-600 transition-colors">+387 61 234 567</a>
                </div>
            </div>

             <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-900 shrink-0">
                    <MapPin className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-semibold text-slate-900">Studio</h3>
                    <p className="text-slate-500">Sarajevo, Bosnia and Herzegovina<br/>(Visits by appointment only)</p>
                </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-slate-50 p-8 rounded-3xl border border-slate-100"
        >
            <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">First Name</label>
                        <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Last Name</label>
                        <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</label>
                    <input type="email" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                </div>

                 <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"></textarea>
                </div>

                <button className="w-full py-4 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                    Send Message <ArrowRight className="w-4 h-4" />
                </button>
            </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;