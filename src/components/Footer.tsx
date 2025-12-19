import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12 px-6 border-t border-slate-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
            {/* Buildly Logo - Small */}
            <div className="w-5 h-5 bg-slate-900 rounded-[3px] relative overflow-hidden flex flex-col justify-end">
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-white/20"></div>
                <div className="w-2.5 h-2.5 bg-white ml-0.5 mb-0.5 rounded-[1px]"></div>
            </div>
            <span className="font-semibold text-sm text-slate-900">Buildly</span>
        </div>
        
        <div className="text-sm text-slate-500 flex flex-wrap justify-center gap-6">
            <Link to="/about" className="hover:text-slate-900">About</Link>
            <Link to="/services" className="hover:text-slate-900">Services</Link>
            <Link to="/projects" className="hover:text-slate-900">Projects</Link>
            <Link to="/contact" className="hover:text-slate-900">Contact</Link>
            <span className="text-slate-300">|</span>
            <a href="#" className="hover:text-slate-900">Privacy</a>
            <a href="#" className="hover:text-slate-900">Terms</a>
        </div>
        
        <div className="text-xs text-slate-400">
            © 2024 Buildly Inc. Sarajevo.
        </div>
      </div>
    </footer>
  );
};

export default Footer;