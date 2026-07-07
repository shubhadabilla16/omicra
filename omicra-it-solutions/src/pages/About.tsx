import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Heart, Shield, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="pt-16 bg-white min-h-screen">
      {/* HERO */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=1920" 
            alt="About Hero" 
            className="w-full h-full object-cover opacity-60 zoom-image grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white" />
        </div>
        <div className="section-content max-w-7xl mx-auto px-6 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-8xl font-display font-bold mb-6 text-slate-900"
            >
              Who <span className="text-primary">We Are</span>
            </motion.h1>
            <motion.p 
              variants={itemVariants}
              className="text-xl text-slate-600 max-w-3xl mx-auto font-light"
            >
              Omicra is a fast-growing IT solutions company dedicated to delivering innovative, scalable, and result-driven digital products.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* STORY */}
      <section className="relative py-32 overflow-hidden bg-gray-50">
        <div className="section-content max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-display font-bold mb-8 text-slate-900">Our Story</h2>
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                className="h-1 bg-primary mb-8 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.3)]" 
              />
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  Omicra was not started with huge investments or a big team . It started with a dream, belief, and the courage to build something independently.
                </p>
                <p>
                  The vision began in 2022 during diploma days, when our founder decided that instead of only searching for opportunities, she wanted to create opportunities for others. From that moment, the journey of learning, planning, and building started with one clear goal . To become a young entrepreneur and inspire the youth to believe in their own ideas.
                </p>
                <p>
                  A life-changing moment came on 15th April 2025, when the dream of starting an IT company was shared with her father. Instead of hesitation, she received complete support, motivation, and trust. Then on 30th April 2025, with her father's blessing and support, Omicra officially began its journey with its very first office.
                </p>
                <p>
                  What started as a small vision soon turned into action. Within months, clients started connecting, projects began growing, and in June 2025, Omicra launched its first offline coding batch to help students learn practical technology skills.
                </p>
                <p>
                  Today, Omicra is growing as a software development and training company focused on innovation, technology, and empowering students through real-world learning opportunities, including MSBTE internships started in 2026.
                </p>
                <p>
                  Behind this journey are not only hard work and dedication, but also the blessings of Guru Daaji, family support, and the belief that with faith and consistency, even a student's dream can become reality.
                </p>
                
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/5 blur-2xl rounded-3xl -z-10" />
              <img 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=800" 
                alt="Our Team" 
                className="w-full h-full object-cover rounded-3xl border border-gray-100 shadow-2xl zoom-image"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="relative py-32 overflow-hidden bg-white">
        <div className="section-content max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-gray-50 p-12 rounded-3xl border border-gray-100 shadow-sm transition-all duration-300"
            >
              <motion.div
                animate={{ rotate: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              >
                <Target className="w-12 h-12 text-primary mb-8" />
              </motion.div>
              <h3 className="text-3xl font-display font-bold mb-6 text-slate-900">Our Mission</h3>
              <ul className="text-slate-600 text-lg leading-relaxed space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>Deliver high-quality and efficient software solutions</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>Help businesses grow through digital transformation</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>Provide cost-effective and scalable services</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>Build long-term client relationships</span>
                </li>
              </ul>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-gray-50 p-12 rounded-3xl border border-gray-100 shadow-sm transition-all duration-300"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                <Eye className="w-12 h-12 text-accent mb-8" />
              </motion.div>
              <h3 className="text-3xl font-display font-bold mb-6 text-slate-900">Our Vision</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                To become a trusted technology partner for businesses across India by delivering innovative, reliable, and scalable digital solutions.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="relative py-32 overflow-hidden bg-gray-50">
        <div className="section-content max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-display font-bold mb-6 text-slate-900"
            >
              Core Values
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              className="h-1 bg-primary mx-auto mb-6 rounded-full" 
            />
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 max-w-2xl mx-auto"
            >
              The principles that guide every line of code we write and every decision we make.
            </motion.p>
          </div>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8"
          >
            {[
              { title: "Innovation", desc: "We constantly push the boundaries of what's possible with modern technology.", icon: Zap, color: "text-primary" },
              { title: "Transparency", desc: "We believe in clear communication and honest business practices.", icon: Eye, color: "text-accent" },
              { title: "Commitment", desc: "We are dedicated to the success of our clients and their projects.", icon: Heart, color: "text-pink-400" },
              { title: "Quality", desc: "We maintain high standards in every project we deliver.", icon: Shield, color: "text-primary" },
              { title: "Customer Satisfaction", desc: "Our ultimate goal is the happiness and success of our customers.", icon: Target, color: "text-accent" }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                whileHover={{ y: -15, scale: 1.02 }}
                className="bg-white text-center p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 group"
              >
                <div className="w-20 h-20 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-8 group-hover:bg-primary group-hover:rotate-12 transition-all duration-500">
                  <value.icon className={cn("w-10 h-10 transition-colors duration-500", value.color, "group-hover:text-white")} />
                </div>
                <h4 className="text-2xl font-display font-bold mb-4 text-slate-900">{value.title}</h4>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
