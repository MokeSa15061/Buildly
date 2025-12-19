import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onGetEstimate: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onGetEstimate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const links = [
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <motion.nav
        style={{ 
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.8)' : 'transparent',
          borderBottomColor: `rgba(0, 0, 0, ${isScrolled ? 0.05 : 0})`
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 backdrop-blur-md border-b border-transparent h-16 flex items-center`}
      >
        <div className="max-w-7xl mx-auto px-6 w-full flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            {/* Buildly Logo - Architectural Block */}
            <div className="w-6 h-6 bg-slate-900 rounded-[4px] relative overflow-hidden flex flex-col justify-end transition-transform group-hover:scale-90">
              <div className="absolute top-0 right-0 w-3 h-3 bg-white/20"></div>
              <div className="w-3 h-3 bg-white ml-0.5 mb-0.5 rounded-[1px]"></div>
            </div>
            <span className="font-semibold text-sm tracking-tight text-slate-900">Buildly</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link 
                key={link.name}
                to={link.path} 
                className={`text-xs font-medium transition-colors ${
                  isActive(link.path) ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onGetEstimate}
              className="hidden md:block text-xs font-medium bg-black text-white px-4 py-2 rounded-full hover:bg-slate-800 transition-all hover:scale-105 active:scale-95"
            >
              Get Estimate
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-900"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
        >
          <div className="flex flex-col gap-6 text-center">
            <Link 
              to="/" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-medium text-slate-900"
            >
              Home
            </Link>
            {links.map((link) => (
              <Link 
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-medium text-slate-900"
              >
                {link.name}
              </Link>
            ))}
            <button 
              onClick={() => {
                onGetEstimate();
                setIsMobileMenuOpen(false);
              }}
              className="mt-4 text-lg font-medium bg-black text-white px-8 py-4 rounded-full"
            >
              Get Estimate
            </button>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Navbar;