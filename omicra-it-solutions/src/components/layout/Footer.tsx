import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/omicra_footer_logo.png"
              alt="Omicra Logo" 
              className="h-[90px] w-auto"
              referrerPolicy="no-referrer"
            />
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed">
            Leading the way in AI-driven digital transformation. We build intelligent systems that scale businesses.
          </p>
          
        </div>

        <div>
          <h4 className="font-display font-bold text-lg mb-6 text-white">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'About Us', 'Services', 'Our Team', 'Contact'].map((item) => (
              <li key={item}>
                <Link to={item === 'Home' ? '/' : item === 'About Us' ? '/about' : item === 'Our Team' ? '/team' : `/${item.toLowerCase().replace(' ', '-')}`} className="text-slate-400 hover:text-primary transition-colors text-sm">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-lg mb-6 text-white">Services</h4>
          <ul className="space-y-4">
            {[
              { name: 'AI & Machine Learning', path: '/ai-solutions' },
              { name: 'Web Development', path: '/services' },
              { name: 'Mobile App Development', path: '/services' },
              { name: 'ERP Solutions', path: '/services' },
              { name: 'Cloud Systems', path: '/services' },
              { name: 'UI/UX Design', path: '/services' }
            ].map((item) => (
              <li key={item.name}>
                <Link to={item.path} className="text-slate-400 hover:text-primary transition-colors text-sm">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-lg mb-6 text-white">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-sm text-slate-400">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span>289 Ashok chowk backside of bank of india solapur, Maharashtra</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-400">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <span>+91 8010855797</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-400">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <span>omicraitsolutions@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest">
        <p>© 2026 Omicra IT Solutions. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
