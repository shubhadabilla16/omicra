import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, BarChart3, Eye, Search, Zap, Shield, Database, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const solutions = [
  {
    title: "AI Chatbots",
    description: "Next-generation conversational AI that understands context, intent, and emotion to provide human-like support.",
    icon: MessageSquare,
    details: "Our chatbots use advanced LLMs to handle complex customer queries, automate sales, and provide 24/7 support across multiple platforms."
  },
  {
    title: "Predictive Analytics",
    description: "Turn your historical data into future insights with our custom-built machine learning models.",
    icon: BarChart3,
    details: "Forecast demand, identify churn risks, and optimize pricing strategies with data-driven confidence."
  },
  {
    title: "Computer Vision",
    description: "Enable your software to see, identify, and process images and videos just like a human would.",
    icon: Eye,
    details: "From facial recognition to automated quality control in manufacturing, we build vision systems that scale."
  },
  {
    title: "NLP Solutions",
    description: "Extract meaning, sentiment, and key information from vast amounts of unstructured text data.",
    icon: Search,
    details: "Automate document processing, sentiment analysis, and content summarization with our Natural Language Processing tools."
  },
  {
    title: "AI Automation",
    description: "Automate repetitive business tasks using intelligent AI workflows that save time and reduce errors.",
    icon: Zap,
    details: "From automated data entry to smart workflow management, we help businesses run faster and smarter."
  },
  {
    title: "Data Intelligence",
    description: "Transform raw data into actionable business insights using advanced AI-powered analytics.",
    icon: Database,
    details: "We help businesses collect, process, and analyze large datasets to make smarter decisions."
  },
  {
    title: "AI Security",
    description: "Protect your systems with AI-powered threat detection and real-time security monitoring.",
    icon: Shield,
    details: "Our AI security solutions detect anomalies, prevent cyber threats, and keep your data safe 24/7."
  },
  {
    title: "Smart ERP AI",
    description: "Integrate AI into your ERP systems for smarter inventory, HR, and business management.",
    icon: Cpu,
    details: "AI-enhanced ERP solutions that predict demand, automate scheduling, and optimize resources."
  }
];

export default function AISolutions() {
  return (
    <div className="pt-16 bg-white min-h-screen">
      {/* HERO */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1920" 
            alt="AI Hero" 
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
            AI <span className="text-primary">Solutions</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-3xl mx-auto italic font-light"
          >
            "We turn data into intelligence."
          </motion.p>
        </div>
      </section>

      {/* SOLUTIONS GRID */}
      <section className="relative py-32 overflow-hidden bg-white">
        <div className="section-content max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 p-12 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group"
              >
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-10 border border-primary/20 group-hover:scale-110 transition-transform">
                  <solution.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-3xl font-display font-bold mb-6 text-slate-900">{solution.title}</h3>
                <p className="text-slate-600 text-lg mb-8 leading-relaxed">{solution.description}</p>
                <p className="text-slate-400 text-sm font-light italic">{solution.details}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="relative py-32 overflow-hidden bg-gray-50">
        <div className="section-content max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-bold mb-6 text-slate-900">Our AI Tech Stack</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-slate-600 max-w-2xl mx-auto">We use the most advanced tools and frameworks to build our intelligent systems.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "PyTorch", icon: Zap },
              { name: "TensorFlow", icon: Cpu },
              { name: "OpenAI", icon: MessageSquare },
              { name: "HuggingFace", icon: Search },
              { name: "Scikit-learn", icon: BarChart3 },
              { name: "LangChain", icon: Database },
              { name: "Pinecone", icon: Shield },
              { name: "NVIDIA CUDA", icon: Zap }
            ].map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex flex-col items-center gap-6 p-10 bg-white rounded-3xl border border-gray-100 group shadow-sm hover:shadow-md transition-all"
              >
                <tech.icon className="w-12 h-12 text-primary/30 group-hover:text-primary transition-colors duration-500" />
                <span className="font-bold tracking-widest uppercase text-[10px] text-slate-400 group-hover:text-slate-900 transition-colors">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      
      
    </div>
  );
}
