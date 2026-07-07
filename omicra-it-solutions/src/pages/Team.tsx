import React from 'react';
import { motion } from 'motion/react';
import { Linkedin, Twitter, Mail } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const founders = [
  {
    name: "Shubhada Billa",
    role: "CEO & Founder",
    image: "subhada di.jpeg",
    bio: "Leading Omicra with a vision for intelligent digital transformation."
  },
  {
    name: "Dhanaraj Billa",
    role: "Co-Founder",
    image: "dhana.jpeg",
    bio: "Driving innovation and strategic growth at Omicra."
  }
];

const developers = [
  { name: "Gayatri Billa", role: "", image: "gayatri (2).jpeg" },
  { name: "Yashraj Billa", role: "", image: "yashraj(2).jpeg" },
  { name: "Prajaktha Ambal", role: "", image: "prajaktha.png" },
  { name: "Vivek Billa", role: "", image: "vivek(2).jpeg" },
  { name: "Ashwini Vaddepalli", role: "", image: "ashwini.jpeg" }
];

export default function Team() {
  return (
    <div className="pt-16 bg-white min-h-screen">
      {/* HERO */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1920" 
            alt="Team Background" 
            className="w-full h-full object-cover opacity-60 zoom-image grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white" />
        </div>
        <div className="section-content max-w-7xl mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-display font-bold mb-6 text-slate-900"
          >
            Our <span className="text-primary">Team</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-3xl mx-auto font-light"
          >
            The visionaries and engineers building the future of AI-driven solutions.
          </motion.p>
        </div>
      </section>

      {/* FOUNDERS SECTION */}
      <section className="relative py-24 overflow-hidden bg-white">
        <div className="section-content max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-4">Founders</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full shadow-[0_0_10px_rgba(59,130,246,0.3)]" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {founders.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-gray-50 p-8 rounded-3xl border border-gray-100 group text-center shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="relative w-48 h-48 mx-auto mb-8 rounded-2xl overflow-hidden border-2 border-primary/30 group-hover:border-primary transition-colors">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-top zoom-image"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-3xl font-display font-bold mb-2 text-slate-900">{member.name}</h3>
                <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">{member.role}</p>
                <p className="text-slate-600 leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPERS SECTION */}
      <section className="relative py-24 overflow-hidden bg-gray-50">
        <div className="section-content max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-4">Managment team</h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full shadow-[0_0_10px_rgba(139,92,246,0.3)]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {developers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-3xl border border-gray-100 group text-center shadow-sm hover:shadow-md transition-all"
              >
                <div className="relative w-32 h-32 mx-auto mb-6 rounded-2xl overflow-hidden border border-gray-100 group-hover:border-accent transition-colors">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-display font-bold mb-1 text-slate-900">{member.name}</h3>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
