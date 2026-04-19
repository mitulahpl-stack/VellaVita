"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (data.success) {
        setIsSuccess(true);
        setFormState({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setIsSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header Section */}
        <div className="max-w-4xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-5xl md:text-7xl text-charcoal mb-8 italic">Let's Compose Something <span className="text-sage">Beautiful</span></h1>
            <p className="font-sans text-charcoal/60 text-lg md:text-xl leading-relaxed max-w-2xl">
              Whether you're seeking a signature scent or inquiring about a bespoke fragrance ritual, our concierge is here to assist in your olfactory journey.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left: Contact Info */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-10"
            >
              {/* Contact Details Cards */}
              <div className="flex gap-6">
                <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center text-sage shadow-sm flex-shrink-0">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-charcoal uppercase tracking-widest text-xs mb-2">Digital Correspondence</h3>
                  <p className="font-serif text-xl text-charcoal/80 italic">concierge@zyovel.com</p>
                  <p className="font-sans text-xs text-charcoal/40 mt-1 uppercase tracking-tighter">Response within 24 hours</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center text-sage shadow-sm flex-shrink-0">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-charcoal uppercase tracking-widest text-xs mb-2">The Scent Line</h3>
                  <p className="font-serif text-xl text-charcoal/80 italic">+91 98765 43210</p>
                  <p className="font-sans text-xs text-charcoal/40 mt-1 uppercase tracking-tighter">Mon — Sat: 10:00 - 19:00</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center text-sage shadow-sm flex-shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-charcoal uppercase tracking-widest text-xs mb-2">Flagship Maison</h3>
                  <p className="font-serif text-xl text-charcoal/80 italic leading-snug">Suite 402, Perfumer's Quarter,<br />South Mumbai, MH — 400001</p>
                </div>
              </div>
            </motion.div>

            {/* Visual Element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1592914610354-fd354ea45e48?w=1200" 
                alt="Our Studio" 
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal/20 backdrop-blur-[1px]" />
              <div className="absolute bottom-8 left-8">
                <p className="font-serif text-white text-2xl italic">Where art meets aroma.</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white rounded-[32px] p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
              <MessageSquare className="h-40 w-40 -rotate-12" />
            </div>

            <h2 className="font-serif text-3xl text-charcoal mb-8 italic">Send a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Your Distinction</label>
                  <input 
                    required 
                    type="text" 
                    value={formState.name}
                    onChange={e => setFormState({...formState, name: e.target.value})}
                    placeholder="Full Name" 
                    className="w-full bg-cream/30 border-b border-charcoal/10 px-0 py-4 font-sans text-sm text-charcoal focus:outline-none focus:border-sage transition-colors placeholder:text-charcoal/20" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Email Address</label>
                  <input 
                    required 
                    type="email" 
                    value={formState.email}
                    onChange={e => setFormState({...formState, email: e.target.value})}
                    placeholder="email@example.com" 
                    className="w-full bg-cream/30 border-b border-charcoal/10 px-0 py-4 font-sans text-sm text-charcoal focus:outline-none focus:border-sage transition-colors placeholder:text-charcoal/20" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Inquiry Subject</label>
                <select 
                  className="w-full bg-cream/30 border-b border-charcoal/10 px-0 py-4 font-sans text-sm text-charcoal focus:outline-none focus:border-sage transition-colors"
                  value={formState.subject}
                  onChange={e => setFormState({...formState, subject: e.target.value})}
                >
                  <option value="">Select a subject...</option>
                  <option value="bespoke">Bespoke Fragrance Consultation</option>
                  <option value="order">Order Registry Inquiry</option>
                  <option value="partnership">Curated Partnerships</option>
                  <option value="other">General Muse</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">The Narrative</label>
                <textarea 
                  required 
                  rows={4} 
                  value={formState.message}
                  onChange={e => setFormState({...formState, message: e.target.value})}
                  placeholder="How may we serve your olfactory interests?" 
                  className="w-full bg-cream/30 border-b border-charcoal/10 px-0 py-4 font-sans text-sm text-charcoal focus:outline-none focus:border-sage transition-colors placeholder:text-charcoal/20 resize-none" 
                ></textarea>
              </div>

              <div className="pt-6">
                <Button 
                  type="submit" 
                  disabled={isSubmitting || isSuccess}
                  className="w-full py-5 bg-charcoal text-cream font-sans text-xs uppercase tracking-[0.2em] font-bold hover:bg-sage flex items-center justify-center gap-3 shadow-xl transition-all"
                >
                  {isSubmitting ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}><Send className="h-4 w-4" /></motion.div>
                  ) : isSuccess ? (
                    'Message Embarked'
                  ) : (
                    <><Send className="h-4 w-4" /> Send Message</>
                  )}
                </Button>
                
                {isSuccess && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    className="text-[10px] text-sage text-center mt-4 font-bold uppercase tracking-widest"
                  >
                    Your inquiry has been archived in our records. We shall reach out shortly.
                  </motion.p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
