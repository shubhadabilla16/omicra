import React from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Cpu, 
  Globe, 
  Smartphone, 
  Database, 
  Cloud, 
  Palette, 
  Zap, 
  ShieldCheck, 
  Clock, 
  Users, 
  ArrowRight,
  MessageSquare,
  BarChart3,
  Eye,
  Search,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const services = [
  {
    title: "Web Development",
    description: "Modern, responsive, and high-performance websites that reflect your brand identity.",
    icon: Globe,
    color: "text-primary"
  },
  {
    title: "Web Applications",
    description: "Scalable and secure web applications designed to streamline business processes.",
    icon: Database,
    color: "text-primary"
  },
  {
    title: "Android Applications",
    description: "User-friendly and performance-driven mobile applications tailored to your needs.",
    icon: Smartphone,
    color: "text-accent"
  },
  {
    title: "Custom ERP Solutions",
    description: "Complete business management systems including Restaurant ERP and Gym ERP.",
    icon: Cpu,
    color: "text-primary"
  },
  {
    title: "E-commerce Solutions",
    description: "Powerful online stores with secure payment integration and easy management.",
    icon: Cloud,
    color: "text-primary"
  },
  {
    title: "AI Solutions",
    description: "Smart chatbot and AI-based systems to automate customer interaction.",
    icon: Zap,
    color: "text-accent"
  }
];

const portfolio = [
  {
    title: "Restaurant ERP System",
    category: "Management Software",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Department Management System",
    category: "Enterprise Solution",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Travel Platform",
    category: "Web Application",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=800",
  }
];

export default function Home() {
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
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="overflow-hidden bg-white">
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center bg-slate-950 pt-16">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920" 
            alt="AI Background" 
            className="w-full h-full object-cover zoom-image opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/20 to-white" />
        </div>
        
        <div className="section-content max-w-7xl mx-auto px-6 w-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-white text-xs font-bold tracking-widest uppercase mb-6 border border-primary/30 backdrop-blur-sm">
              <Zap className="w-4 h-4 text-primary" /> Leading the AI Revolution
            </motion.div>
            <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-display font-bold leading-[1.1] mb-8 tracking-tight text-white">
              The Future of <br />
              <span className="text-primary italic relative">
                Intelligence
                <motion.span 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1, duration: 1 }}
                  className="absolute bottom-2 left-0 h-2 bg-primary/30 -z-10"
                />
              </span>
            </motion.h1>
            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-200 mb-10 leading-relaxed font-light max-w-2xl">
              Omicra is a fast-growing IT solutions company dedicated to delivering innovative, scalable, and result-driven digital products.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6">
              
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              
              <Link to="/contact" className="text-white font-bold hover:text-primary transition-colors flex items-center gap-2 group">
                Get Free Consultation 
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-10 bg-gradient-to-b from-primary to-transparent rounded-full"
          />
        </motion.div>
      </section>

      {/* SERVICES SECTION */}
      <section className="relative py-32 overflow-hidden bg-gray-50">
        <div className="section-content max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold mb-6 text-slate-900"
            >
              Our <span className="text-primary">Expertise</span>
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              className="h-1 bg-primary mx-auto mb-8 rounded-full"
            />
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 max-w-2xl mx-auto text-lg"
            >
              Driving digital excellence through specialized AI and engineering services.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:rotate-12 transition-all duration-500">
                  <service.icon className={cn("w-8 h-8 transition-colors duration-500", service.color, "group-hover:text-white")} />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4 text-slate-900">{service.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <Link to="/services" className="inline-flex items-center text-sm font-bold text-primary hover:text-slate-900 transition-colors group/link">
                  LEARN MORE 
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE OMICRA SECTION */}
      <section className="relative py-32 overflow-hidden bg-white">
        <div className="section-content max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold mb-6 text-slate-900"
            >
              Why Choose <span className="text-primary">Omicra</span>
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              className="h-1 bg-primary mx-auto mb-8 rounded-full"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Client-Focused Approach", desc: "We prioritize understanding your business needs and goals before starting any project. Every solution is customized to deliver maximum value.", icon: Users },
              { title: "Affordable & Scalable Solutions", desc: "Our services are designed to be cost-effective without compromising on quality. We build scalable systems that grow with your business.", icon: BarChart3 },
              { title: "Fast Project Delivery", desc: "We follow a structured development process to ensure timely delivery of projects while maintaining high-quality standards.", icon: Clock },
              { title: "Modern Technologies", desc: "We use the latest tools and technologies to build secure, high-performance, and future-ready applications.", icon: Zap },
              { title: "Strong Technical Expertise", desc: "Our team has strong knowledge in development, design, and system architecture to build reliable solutions.", icon: Cpu },
              { title: "Continuous Support & Maintenance", desc: "We provide ongoing support even after project completion to ensure smooth performance and quick issue resolution.", icon: MessageSquare }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-gray-50 rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <item.icon className="w-10 h-10 text-primary mb-6" />
                <h4 className="text-xl font-bold mb-4 text-slate-900">{item.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKING PROCESS SECTION */}
      <section className="relative py-32 overflow-hidden bg-gray-50">
        <div className="section-content max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold mb-6 text-slate-900"
            >
              Our Working <span className="text-primary">Process</span>
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              className="h-1 bg-primary mx-auto mb-8 rounded-full"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { step: "01", title: "Requirement Analysis", desc: "We carefully understand the client's business needs, goals, and expectations to define the project scope clearly." },
              { step: "02", title: "Planning & Strategy", desc: "We create a structured plan including features, timeline, and technology stack for smooth execution." },
              { step: "03", title: "Design & Development", desc: "Our team designs user-friendly interfaces and develops the system using modern technologies." },
              { step: "04", title: "Testing & Quality Check", desc: "We thoroughly test the system to ensure it is bug-free, secure, and fully functional at every stage." },
              { step: "05", title: "Deployment", desc: "Once everything is finalized, we deploy the project on a live server with proper configuration." },
              { step: "06", title: "Support & Maintenance", desc: "We provide continuous support after delivery to handle updates, improvements, and technical issues." }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative p-10 bg-white rounded-3xl border border-gray-100 shadow-sm"
              >
                <span className="absolute top-6 right-8 text-6xl font-display font-bold text-primary/10">{item.step}</span>
                <h4 className="text-xl font-bold mb-4 text-slate-900 relative z-10">{item.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed relative z-10">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI HIGHLIGHT SECTION */}
      <section className="relative py-32 overflow-hidden bg-white">
        <div className="section-content max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 text-slate-900 leading-tight">
                AI-First <br /><span className="text-primary">Transformation</span>
              </h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                We integrate advanced machine learning and generative AI into the core of your business operations, creating systems that don't just process data, but understand it.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {[
                  "Predictive Analytics",
                  "Generative AI Agent",
                  "Computer Vision",
                  "NLP Solutions"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-slate-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/ai-solutions">
                <Button size="lg" className="glow-button bg-primary text-white h-14 px-10 text-lg font-bold rounded-full">
                  View AI Solutions
                </Button>
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full" />
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" 
                alt="AI Tech" 
                className="relative w-full h-full object-cover rounded-3xl border border-gray-100 shadow-2xl zoom-image"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-32 overflow-hidden bg-gray-50">
        <div className="section-content max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 text-slate-900 tracking-tight">
              Ready to build the <span className="text-primary">future?</span>
            </h2>
            <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto font-light">
              Join the ranks of forward-thinking enterprises leveraging Omicra's intelligent solutions to lead their industries.
            </p>
            <Link to="/contact">
              <Button size="lg" className="glow-button bg-primary text-white h-16 px-12 text-xl font-bold rounded-full">
                Get Free Consultation
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
