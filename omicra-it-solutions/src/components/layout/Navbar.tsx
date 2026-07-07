import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'AI Solutions', path: '/ai-solutions' },
  { name: 'Our Team', path: '/team' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = location.pathname === '/';

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4',
        scrolled 
          ? 'py-2 bg-white backdrop-blur-xl border-b border-gray-200 shadow-[0_8px_32px_rgba(0,0,0,0.1)]' 
          : isHomePage 
            ? 'py-3 bg-white'
            : 'py-3 bg-white backdrop-blur-lg border-b border-gray-200'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img 
            src="https://i.ibb.co/hRXppKK8/Whats-App-Image-2026-03-04-at-7-20-59-PM-1.jpg" 
            alt="Omicra Logo" 
            className="h-[55px] w-auto"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'nav-link uppercase tracking-widest text-[10px] font-bold transition-all duration-300 relative py-2',
                  location.pathname === item.path && location.pathname !== '/' ? item.path === location.pathname : location.pathname === item.path 
                    ? 'text-primary' 
                    :                                                     'text-gray-600 hover:text-primary'
                )}
              >
                {item.name}
                {location.pathname === item.path && (
                  <motion.div 
                    key={item.path}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                  />
                )}
              </Link>
            ))}
          </div>
          <Link to="/contact">
            <Button className="glow-button bg-primary hover:bg-primary/90 text-white font-bold rounded-full px-8 border-none shadow-[0_0_15px_rgba(59,130,246,0.4)] transition-all duration-300 hover:scale-105">
              Get Free Quote
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-white transition-colors hover:text-primary"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-slate-950/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden shadow-2xl"
          >
            <div className="p-8 flex flex-col gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'text-lg font-display font-bold py-2 flex items-center justify-between border-b border-white/5 transition-colors',
                    location.pathname === item.path && location.pathname !== '/' ? item.path === location.pathname : location.pathname === item.path ? 'text-primary' : 
                    'text-white/70 hover:text-white'
                  )}
                >
                  {item.name}
                  <ChevronRight className="w-5 h-5 opacity-30" />
                </Link>
              ))}
              <Button className="glow-button w-full bg-primary text-white mt-4 rounded-full h-14 text-lg font-bold">
                Get Free Consultation
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
