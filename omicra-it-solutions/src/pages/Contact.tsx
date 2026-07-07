import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await emailjs.send(
        'service_2muvqka',
        'template_d5aar9j',
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          message: formData.message,
        },
        'lURPkYNE3oLPfr3Z0'
      );
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      setStatus('error');
    }
    setLoading(false);
  };

  return (
    <div className="pt-16 bg-white min-h-screen">
      {/* HERO */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1920" 
            alt="Contact Hero" 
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
            Let's <span className="text-primary">Connect</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-3xl mx-auto font-light"
          >
            Ready to start your next intelligent project? We're here to help you navigate the future of technology.
          </motion.p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="relative py-32 overflow-hidden bg-white">
        <div className="section-content max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* INFO */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div>
                <h2 className="text-4xl font-display font-bold mb-6 text-slate-900">Get in Touch</h2>
                <div className="w-20 h-1 bg-primary mb-8 rounded-full" />
                <p className="text-slate-600 text-lg leading-relaxed">
                  Whether you have a specific project in mind or just want to explore how AI can benefit your business, our team is ready to listen.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { icon: MapPin, title: "Our Location", content: "289 Ashok chowk backside of bank of india solapur, Maharashtra", color: "text-primary" },
                  { icon: Phone, title: "Phone", content: "+91 8010855797", color: "text-accent" },
                  { icon: Mail, title: "Email", content: "omicraitsolutions@gmail.com", color: "text-pink-400" }
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-6 bg-gray-50 p-6 rounded-2xl group hover:bg-white hover:shadow-xl transition-all border border-gray-100">
                    <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center shrink-0 border border-gray-100">
                      <item.icon className={cn("w-7 h-7", item.color)} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1 text-slate-900">{item.title}</h4>
                      <p className="text-slate-500">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-8 bg-gray-50 rounded-3xl flex items-center gap-6 border border-gray-100">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-lg text-slate-900">Quick Response Time</p>
                  <p className="text-slate-500">We usually respond within 24 hours.</p>
                </div>
              </div>
            </motion.div>

            {/* FORM */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 bg-white rounded-3xl border border-gray-100 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl" />
              
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                    <Input name="name" value={formData.name} onChange={handleChange} required className="bg-gray-50 border-gray-100 h-14 focus:border-primary transition-all rounded-xl text-slate-900 placeholder:text-slate-400" placeholder="John Doe" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                    <Input name="email" value={formData.email} onChange={handleChange} required type="email" className="bg-gray-50 border-gray-100 h-14 focus:border-primary transition-all rounded-xl text-slate-900 placeholder:text-slate-400" placeholder="john@example.com" />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
                  <Input name="phone" value={formData.phone} onChange={handleChange} className="bg-gray-50 border-gray-100 h-14 focus:border-primary transition-all rounded-xl text-slate-900 placeholder:text-slate-400" placeholder="+91 000 000 0000" />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Message</label>
                  <Textarea name="message" value={formData.message} onChange={handleChange} required className="bg-gray-50 border-gray-100 min-h-[180px] focus:border-primary transition-all rounded-xl text-slate-900 placeholder:text-slate-400" placeholder="Tell us about your project..." />
                </div>

                {status === 'success' && (
                  <div className="p-4 bg-green-50 text-green-600 rounded-xl font-bold text-center">
                    ✅ Message sent successfully! We'll get back to you soon.
                  </div>
                )}
                {status === 'error' && (
                  <div className="p-4 bg-red-50 text-red-600 rounded-xl font-bold text-center">
                    ❌ Something went wrong. Please try again!
                  </div>
                )}

                <Button type="submit" disabled={loading} className="glow-button w-full bg-primary text-white h-16 text-lg font-bold rounded-xl shadow-2xl">
                  {loading ? 'Sending...' : 'Send Message'} <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}