"use client";
import { motion } from "framer-motion";
import { CategoryCard } from "@/src/components/ui/CategoryCard";
import { categories } from "@/src/lib/mockData";

export function Categories() {
  return (
    <section className="py-24 bg-warm-white">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal max-w-md">
            Curated for your <span className="italic">daily rituals</span>
          </h2>
          <p className="font-sans text-sm text-charcoal/60 max-w-xs">
            Explore our fragrance families designed to evoke emotion and leave a lasting impression.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              whileInView={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
            >
              <CategoryCard category={category} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
