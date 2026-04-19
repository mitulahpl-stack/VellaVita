"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 200]);

  const headline = "Scents Rooted in Emotion".split(" ");

  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-cream flex flex-col md:flex-row">
      {/* Text Panel */}
      <div className="flex-1 flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-32 md:pt-0 z-10">
        <div className="max-w-xl">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-charcoal mb-6">
            {headline.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.15 + 0.2,
                  ease: [0.2, 0.65, 0.3, 0.9],
                }}
                className={`inline-block mr-3 ${i === 0 || i === 3 ? 'italic' : ''}`}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="font-sans text-lg text-charcoal/80 mb-10 max-w-md"
          >
            Discover pure, potent olfactory formulations designed to evoke memories and leave a lasting impression.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button variant="luxury">Explore Collection</Button>
            <Button variant="luxuryOutline">Our Story</Button>
          </motion.div>
        </div>
      </div>

      {/* Image Panel */}
      <div className="flex-[1.5] relative h-[50vh] md:h-full overflow-hidden mt-12 md:mt-0">
        <motion.div style={{ y }} className="absolute inset-0 h-[120%] -top-[10%]">
          <img 
            src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1600&q=80" 
            alt="ZYOVEL Perfumes Luxury Perfumes" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/10 mix-blend-multiply" />
        </motion.div>

        {/* Floating Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-8 md:bottom-16 md:-left-16 z-20 w-32 h-32 rounded-full bg-cream flex items-center justify-center shadow-2xl"
        >
          <div className="relative w-full h-full animate-[spin_15s_linear_infinite]">
            <svg viewBox="0 0 100 100" className="w-full h-full p-2">
              <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
              <text className="font-sans text-[10px] uppercase tracking-[0.2em] fill-charcoal">
                <textPath href="#circlePath">100% Fine Fragrance • Pure •</textPath>
              </text>
            </svg>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">✨</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 md:left-24 -translate-x-1/2 md:translate-x-0 z-20 flex flex-col items-center gap-2"
      >
        <span className="font-sans text-[10px] uppercase tracking-widest text-charcoal/60">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-charcoal/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
