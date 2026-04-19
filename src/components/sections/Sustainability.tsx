"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

function AnimatedNumber({ value, suffix = "" }: { value: number, suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <span ref={ref}>
      {isInView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        >
          {value}
        </motion.span>
      ) : "0"}
      {suffix}
    </span>
  );
}

export function Sustainability() {
  return (
    <section className="py-24 bg-charcoal text-cream relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl mb-6"
          >
            Our Pledge to the <span className="italic">Planet</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-cream/70 text-lg leading-relaxed"
          >
            We believe that true luxury shouldn't cost the earth. From ethically sourced ingredients to fully recyclable packaging, every decision we make is guided by our commitment to sustainability and regeneration.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-cream/20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center pt-8 md:pt-0"
          >
            <span className="font-serif text-5xl md:text-6xl text-gold mb-4">
              <AnimatedNumber value={0} />%
            </span>
            <span className="font-sans text-sm uppercase tracking-widest text-cream/80">
              Plastic Packaging
            </span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center pt-8 md:pt-0"
          >
            <span className="font-serif text-5xl md:text-6xl text-gold mb-4">
              <AnimatedNumber value={2026} />
            </span>
            <span className="font-sans text-sm uppercase tracking-widest text-cream/80">
              Carbon Neutral Target
            </span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col items-center pt-8 md:pt-0"
          >
            <span className="font-serif text-5xl md:text-6xl text-gold mb-4">
              <AnimatedNumber value={10} suffix="k+" />
            </span>
            <span className="font-sans text-sm uppercase tracking-widest text-cream/80">
              Trees Planted
            </span>
          </motion.div>
        </div>
      </div>

      {/* Decorative Botanical SVG */}
      <div className="absolute bottom-0 left-0 w-full opacity-5 pointer-events-none">
        <svg viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 256L48 245.3C96 235 192 213 288 213.3C384 213 480 235 576 224C672 213 768 171 864 165.3C960 160 1056 192 1152 197.3C1248 203 1344 181 1392 170.7L1440 160V320H1392C1344 320 1248 320 1152 320C1056 320 960 320 864 320C768 320 672 320 576 320C480 320 384 320 288 320C192 320 96 320 48 320H0V256Z" fill="currentColor"/>
        </svg>
      </div>
    </section>
  );
}
