"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ingredients = [
  {
    id: "ing1",
    name: "Oud Wood",
    description: "Sourced from the rarest agarwood trees, our oud provides a rich, smoky, and deeply complex base note that lingers on the skin for hours, creating an unforgettable sillage.",
    stat: 24,
    statLabel: "Hour Longevity",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=1200&q=80",
  },
  {
    id: "ing2",
    name: "Damask Rose",
    description: "Hand-picked at dawn to preserve their delicate aroma, our Damask roses offer a velvety, romantic heart note that adds elegance and timeless beauty to our floral compositions.",
    stat: 100,
    statLabel: "Pure Extract",
    image: "https://images.unsplash.com/photo-1496062031456-07b8f162a322?w=1200&q=80",
  },
  {
    id: "ing3",
    name: "Calabrian Bergamot",
    description: "Sun-drenched citrus from southern Italy. This sparkling top note provides an immediate burst of freshness, awakening the senses and perfectly balancing deeper, woody accords.",
    stat: 100,
    statLabel: "Natural Origin",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=1200&q=80",
  }
];

function AnimatedCounter({ value }: { value: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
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
    </span>
  );
}

export function Ingredients() {
  return (
    <section className="py-24 bg-warm-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl text-charcoal mb-4"
          >
            Masterful <span className="italic">Notes</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-charcoal/60 max-w-xl mx-auto"
          >
            We source the highest quality raw materials, extracting their pure essence to create transformative olfactory experiences.
          </motion.p>
        </div>

        <div className="flex flex-col gap-24 md:gap-32">
          {ingredients.map((ingredient, index) => {
            const isEven = index % 2 === 0;
            const ref = useRef(null);
            const { scrollYProgress } = useScroll({
              target: ref,
              offset: ["start end", "end start"]
            });
            const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

            return (
              <div key={ingredient.id} ref={ref} className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-20 items-center`}>
                <div className="flex-1 w-full overflow-hidden rounded-2xl aspect-[4/5] md:aspect-square relative">
                  <motion.div style={{ y }} className="absolute inset-0 h-[120%] -top-[10%]">
                    <img 
                      src={ingredient.image} 
                      alt={ingredient.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
                
                <div className="flex-1 flex flex-col justify-center">
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                  >
                    <div className="flex items-end gap-2 mb-6 text-sage">
                      <span className="font-serif text-6xl leading-none">
                        <AnimatedCounter value={ingredient.stat} />%
                      </span>
                      <span className="font-sans text-xs uppercase tracking-widest font-semibold pb-1">
                        {ingredient.statLabel}
                      </span>
                    </div>
                    
                    <h3 className="font-serif text-3xl md:text-4xl text-charcoal mb-6">
                      {ingredient.name}
                    </h3>
                    
                    <p className="font-sans text-charcoal/70 leading-relaxed mb-8 text-lg">
                      {ingredient.description}
                    </p>
                    
                    <a href="#" className="group inline-flex items-center gap-2 font-sans text-sm uppercase tracking-widest text-charcoal font-semibold">
                      <span className="relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-charcoal after:transition-transform after:duration-300 group-hover:after:origin-bottom-left group-hover:after:scale-x-100">
                        Learn More
                      </span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
