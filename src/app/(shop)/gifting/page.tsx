"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/src/components/ui/Button";
import Link from "next/link";

export default function GiftingPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-charcoal mb-6"
          >
            The Art of <span className="italic">Gifting</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans text-charcoal/60 max-w-2xl mx-auto text-lg"
          >
            Elevate every occasion with a ZYOVEL Perfumes fragrance. Beautifully packaged, thoughtfully curated, and unforgettable.
          </motion.p>
        </div>

        {/* Featured Gift Section */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <div className="aspect-square overflow-hidden rounded-2xl">
              <img 
                src="https://images.unsplash.com/photo-1512413914695-1f568600041c?w=1200&q=80" 
                alt="Luxury Gift Box" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 flex flex-col items-start"
          >
            <span className="font-sans text-xs uppercase tracking-widest text-sage mb-4">Signature Packaging</span>
            <h2 className="font-serif text-4xl text-charcoal mb-6">Unboxing an Experience</h2>
            <p className="font-sans text-charcoal/70 leading-relaxed mb-8 text-lg">
              Every ZYOVEL Perfumes order arrives in our signature textured charcoal box, tied with a sage ribbon. Inside, the fragrance rests on a bed of crushed velvet, accompanied by a personalized, hand-written note card.
            </p>
            <ul className="flex flex-col gap-4 mb-10 font-sans text-charcoal/80">
              <li className="flex items-center gap-3">
                <span className="text-gold">✦</span> Complimentary luxury gift wrapping
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gold">✦</span> Custom engraved bottle caps available
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gold">✦</span> Personalized wax-sealed message
              </li>
            </ul>
            <Link href="/collections">
              <Button variant="luxury" className="px-10 py-6">Shop Gifts</Button>
            </Link>
          </motion.div>
        </div>

        {/* Discovery Set Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-charcoal text-cream rounded-2xl p-12 md:p-20 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20 mix-blend-overlay">
            <img 
              src="https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=1600&q=80" 
              alt="Texture" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="font-sans text-xs uppercase tracking-widest text-gold mb-4 block">The Perfect Introduction</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">The Discovery Set</h2>
            <p className="font-sans text-cream/80 mb-10 text-lg">
              Can't decide? Gift the entire ZYOVEL Perfumes collection with our Discovery Set. Six 10ml miniature bottles elegantly presented in a keepsake box.
            </p>
            <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-charcoal px-10 py-6">
              Explore the Set — ₹8,500
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
