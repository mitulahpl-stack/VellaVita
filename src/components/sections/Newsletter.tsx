"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/src/components/ui/Button";

export function Newsletter() {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <section className="py-24 bg-cream border-t border-sage/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal leading-tight">
              "Nature is the <span className="italic">ultimate luxury</span>."
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full max-w-md"
          >
            <h3 className="font-sans text-sm uppercase tracking-widest text-charcoal font-semibold mb-6">
              Join the Ritual
            </h3>
            <p className="font-sans text-charcoal/70 mb-8">
              Subscribe to receive exclusive offers, early access to new launches, and expert fragrance advice.
            </p>
            
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className={`w-full bg-transparent border-b py-3 px-0 font-sans text-charcoal placeholder:text-charcoal/40 focus:outline-none transition-colors duration-300 ${
                    isFocused ? 'border-gold' : 'border-charcoal/20'
                  }`}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  required
                />
              </div>
              <Button variant="luxury" className="w-full">
                Subscribe
              </Button>
              <p className="font-sans text-[10px] text-charcoal/50 text-center">
                By subscribing, you agree to our Privacy Policy and Terms of Service.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
