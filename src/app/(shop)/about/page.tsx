"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Sustainability } from "@/src/components/sections/Sustainability";

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 bg-warm-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-charcoal mb-6"
          >
            Our <span className="italic">Heritage</span>
          </motion.h1>
        </div>

        {/* Story Section */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 flex flex-col items-start"
          >
            <span className="font-sans text-xs uppercase tracking-widest text-sage mb-4">The Beginning</span>
            <h2 className="font-serif text-4xl text-charcoal mb-6">A Symphony of Scent</h2>
            <p className="font-sans text-charcoal/70 leading-relaxed mb-6 text-lg">
              Founded in 2024, ZYOVEL Perfumes was born from a desire to return to the golden age of perfumery. We believe that a fragrance is more than just a scent; it is an invisible garment, a memory captured in a bottle, and a deeply personal expression of identity.
            </p>
            <p className="font-sans text-charcoal/70 leading-relaxed text-lg">
              Our master perfumers blend ancient extraction techniques with modern olfactory science, creating compositions that are both timeless and entirely unique. Every bottle of ZYOVEL Perfumes is a testament to the art of slow luxury.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <img 
                src="https://images.unsplash.com/photo-1595425970377-c9703cc48a7c?w=1200&q=80" 
                alt="Perfume Creation" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Reuse Sustainability Section */}
      <Sustainability />
    </div>
  );
}
