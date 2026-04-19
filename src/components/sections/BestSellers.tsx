"use client";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductCard } from "@/src/components/ui/ProductCard";

export function BestSellers() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    dragFree: true,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (data.success) {
          // Filter only bestsellers or just take top few
          const bestSellers = data.data.filter((p: any) => p.badge === 'Bestseller' || p.badge === 'New');
          setProducts(bestSellers.length > 0 ? bestSellers : data.data);
        }
      } catch (error) {
        console.error('Failed to fetch bestsellers:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section className="py-24 bg-cream overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-end justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-sage"></div>
              <span className="font-sans text-xs uppercase tracking-widest text-sage">Most Loved</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal">
              Bestselling <span className="italic">Fragrances</span>
            </h2>
          </motion.div>

          <div className="hidden md:flex gap-4">
            <button 
              onClick={scrollPrev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-colors hover:bg-charcoal hover:text-cream"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button 
              onClick={scrollNext}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-colors hover:bg-charcoal hover:text-cream"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4 md:-ml-6">
              {loading ? (
                // Skeleton
                [...Array(4)].map((_, i) => (
                  <div key={i} className="min-w-[280px] sm:min-w-[320px] md:min-w-[350px] pl-4 md:pl-6">
                    <div className="aspect-[4/5] bg-charcoal/5 rounded-xl animate-pulse" />
                  </div>
                ))
              ) : (
                products.map((product: any, index: number) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="min-w-[280px] sm:min-w-[320px] md:min-w-[350px] pl-4 md:pl-6"
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
