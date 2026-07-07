import React from 'react';
import { motion } from 'motion/react';
import { 
  Cpu, 
  Globe, 
  Smartphone, 
  Database, 
  Cloud, 
  Palette,
  CheckCircle2,
  Zap
} from 'lucide-react';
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
    description: "We create modern, responsive, and high-performance websites that reflect your brand identity and help you attract more customers.",
    features: ["Responsive Design", "Brand Identity", "SEO Optimized", "High Performance"],
    icon: Globe,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Web Applications",
    description: "Scalable and secure web applications designed to streamline business processes and improve efficiency.",
    features: ["Scalable Architecture", "Secure Systems", "Process Automation", "Efficiency Focused"],
    icon: Database,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Android Applications",
    description: "We develop user-friendly and performance-driven mobile applications tailored to your business needs.",
    features: ["User-Friendly UI", "Performance Driven", "Tailored Solutions", "Android Native"],
    icon: Smartphone,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Custom ERP Solutions",
    description: "Complete business management systems including Restaurant ERP, Gym ERP, and custom ERP for various industries.",
    features: ["Restaurant ERP", "Gym ERP", "Inventory Management", "HR & Payroll"],
    icon: Cpu,
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "E-commerce Solutions",
    description: "We build powerful online stores with secure payment integration and easy product management.",
    features: ["Online Stores", "Payment Integration", "Product Management", "Secure Checkout"],
    icon: Cloud,
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "AI Solutions",
    description: "Smart chatbot and AI-based systems to automate customer interaction and improve user experience.",
    features: ["Smart Chatbots", "AI Automation", "User Experience", "Predictive Analytics"],
    icon: Zap,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Coding Coaching",
    description: "Practical training programs for students to build strong programming and development skills.",
    features: ["Practical Training", "Programming Skills", "Development Skills", "Student Mentorship"],
    icon: Palette,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Services() {
  return (
    <div className="pt-16 bg-white min-h-screen">
      {/* HERO */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920" 
            alt="Services Hero" 
            className="w-full h-full object-cover opacity-60 zoom-image"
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
            Our <span className="text-primary">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-3xl mx-auto font-light"
          >
            We offer a wide range of technical services designed to help your business innovate and scale in the digital landscape.
          </motion.p>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section className="relative py-32 overflow-hidden bg-white">
        <div className="section-content max-w-7xl mx-auto px-6 space-y-40">
          {services.map((service, index) => (
            <div key={service.title} className={cn(
              "flex flex-col gap-20 items-center",
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            )}>
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1 space-y-8"
              >
                <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 leading-tight">{service.title}</h2>
                <p className="text-xl text-slate-600 leading-relaxed">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-slate-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex-1 w-full relative"
              >
                <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full" />
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="relative w-full h-full object-cover rounded-3xl border border-gray-100 shadow-2xl zoom-image"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
