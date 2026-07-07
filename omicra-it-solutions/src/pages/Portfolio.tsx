import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const projects = [
  {
    title: "Restaurant ERP System",
    category: "Enterprise Solution",
    description: "A comprehensive management system for large-scale restaurant chains with AI-powered inventory forecasting.",
    tech: ["React", "Node.js", "PostgreSQL", "TensorFlow"],
    problem: "Inefficient inventory management leading to 15% food waste.",
    solution: "Implemented a predictive model that forecasts demand based on historical data and local events.",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Department Management System",
    category: "Management Software",
    description: "Streamlined workflow and resource management for government departments with automated document classification.",
    tech: ["Next.js", "Python", "MongoDB", "AWS"],
    problem: "Manual document processing taking weeks to complete.",
    solution: "Built an NLP-based classification system that reduced processing time by 80%.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Travel Platform",
    category: "Consumer Web App",
    description: "An intelligent travel booking platform with personalized itinerary generation using generative AI.",
    tech: ["React", "Go", "Redis", "OpenAI API"],
    problem: "Users spending hours planning complex multi-city trips.",
    solution: "Integrated a custom LLM agent that generates optimized itineraries in seconds.",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Portfolio() {
  return (
    <div className="pt-16 bg-white min-h-screen">
      {/* HERO */}
      <section className="relative py-24 bg-secondary text-white">
        <div className="section-content max-w-7xl mx-auto px-6 text-center">
          <motion.h1 {...fadeIn} className="text-5xl md:text-7xl font-display font-bold mb-6">Our Portfolio</motion.h1>
          <motion.p {...fadeIn} className="text-xl text-white/80 max-w-3xl mx-auto font-light">
            Showcasing our most impactful projects and the intelligent solutions we've delivered.
          </motion.p>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-32">
          {projects.map((project, index) => (
            <div key={project.title} className={cn(
              "flex flex-col gap-12 items-center",
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            )}>
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1 space-y-8"
              >
                <div>
                  <span className="text-accent font-bold tracking-widest uppercase text-xs mb-2 block">{project.category}</span>
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-secondary">{project.title}</h2>
                </div>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-secondary font-bold mb-1">The Problem:</h4>
                    <p className="text-gray-500">{project.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-secondary font-bold mb-1">The Solution:</h4>
                    <p className="text-gray-500">{project.solution}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-none text-xs font-medium text-gray-600">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4">
                  <Button className="bg-primary text-white hover:bg-secondary font-bold px-8 rounded-none">
                    View Project <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                  <Button variant="outline" className="rounded-none border-gray-200 hover:bg-gray-50 px-8">
                    Case Study
                  </Button>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1 w-full"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover shadow-2xl"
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

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
