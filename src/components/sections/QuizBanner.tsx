"use client";
import { motion } from "framer-motion";
import { Button } from "@/src/components/ui/Button";

export function QuizBanner() {
  return (
    <section className="relative py-32 bg-sage overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[60%] aspect-square rounded-full border border-white/10"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[40%] -left-[20%] w-[80%] aspect-square rounded-full border border-white/10"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto flex flex-col items-center"
        >
          <span className="font-sans text-xs uppercase tracking-widest text-white/80 mb-4">
            Personalized Fragrance
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6">
            Find Your <span className="italic">Signature Scent</span>
          </h2>
          <p className="font-sans text-white/90 text-lg mb-10 max-w-md">
            Take our 60-second scent quiz to discover the fragrance profile best suited for your unique personality.
          </p>
          
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-gold via-cream to-gold rounded-none blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            <Button className="relative bg-white text-sage hover:bg-cream rounded-none uppercase tracking-widest text-xs py-6 px-10 font-bold">
              Take the Quiz
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
