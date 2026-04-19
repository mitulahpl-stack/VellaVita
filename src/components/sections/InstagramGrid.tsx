"use client";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { instagramImages } from "@/src/lib/mockData";

export function InstagramGrid() {
  return (
    <section className="py-24 bg-warm-white">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl text-charcoal mb-4">
            As Seen On <span className="italic">#ZYOVEL PerfumesFragrances</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {instagramImages.map((image, index) => (
            <motion.a
              key={index}
              href="#"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden bg-cream ${
                index === 1 || index === 4 ? 'aspect-square' : 'aspect-[4/5]'
              }`}
            >
              <img 
                src={image} 
                alt="Instagram post" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                <div className="flex flex-col items-center text-white transform translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                  <Instagram className="h-8 w-8 mb-2" />
                  <span className="font-sans text-xs uppercase tracking-widest">@ZYOVEL PerfumesFragrances</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" className="border-charcoal text-charcoal hover:bg-charcoal hover:text-white rounded-none uppercase tracking-widest text-xs py-6 px-10">
            Follow Us @ZYOVEL PerfumesFragrances
          </Button>
        </div>
      </div>
    </section>
  );
}
