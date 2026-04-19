"use client";
import { motion } from "framer-motion";

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    image: string;
  };
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-none cursor-pointer">
      <img
        src={category.image}
        alt={category.name}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/20 transition-opacity duration-300 group-hover:bg-black/30" />
      
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        <h3 className="font-serif text-3xl text-white md:text-4xl">{category.name}</h3>
        <div className="mt-4 overflow-hidden">
          <span className="inline-block translate-y-full font-sans text-sm uppercase tracking-widest text-white transition-transform duration-300 group-hover:translate-y-0 relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-white after:transition-transform after:duration-300 group-hover:after:origin-bottom-left group-hover:after:scale-x-100">
            Shop Now
          </span>
        </div>
      </div>
    </div>
  );
}
