"use client";

import { useState, useEffect, useRef } from "react";
import { Search, X, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { IProduct } from "@/src/models/Product";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<IProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<IProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 100);
      fetchProducts();
    } else {
      document.body.style.overflow = "unset";
      setSearchQuery("");
      setFilteredProducts([]);
    }
  }, [isOpen]);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/products");
      const data = await res.json();
      if (data.success) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (searchQuery.length > 1) {
      const filtered = products.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered.slice(0, 6));
    } else {
      setFilteredProducts([]);
    }
  }, [searchQuery, products]);

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex flex-col bg-white"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 md:px-12 md:py-6 border-b border-cream">
            <div className="flex-1 flex items-center gap-4">
              <Search className="h-5 w-5 text-charcoal/50" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search for fragrances, notes, or collections..."
                className="w-full bg-transparent text-charcoal text-lg md:text-2xl outline-none placeholder:text-charcoal/30 font-serif italic"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-cream rounded-full transition-colors"
            >
              <X className="h-6 w-6 text-charcoal" />
            </button>
          </div>

          {/* Results Area */}
          <div className="flex-1 overflow-y-auto bg-cream/30">
            <div className="container mx-auto px-6 py-8 md:px-12 md:py-12">
              {searchQuery.length === 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-charcoal/50 mb-6">Popular Categories</h3>
                    <div className="flex flex-wrap gap-3">
                      {["Floral", "Woody", "Oriental", "Fresh", "Citrus"].map((category) => (
                        <button
                          key={category}
                          onClick={() => setSearchQuery(category)}
                          className="px-6 py-2 bg-white border border-charcoal/10 rounded-full text-sm text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white transition-all duration-300"
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-charcoal/50 mb-6">Quick Links</h3>
                    <div className="space-y-4">
                      {["New Arrivals", "Best Sellers", "Sample Sets", "Gifting Guide"].map((link) => (
                        <Link
                          key={link}
                          href="/collections"
                          onClick={onClose}
                          className="flex items-center justify-between group py-2"
                        >
                          <span className="font-serif text-xl italic text-charcoal group-hover:pl-2 transition-all duration-300">{link}</span>
                          <ArrowRight className="h-4 w-4 text-charcoal opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.map((product: IProduct & { _id: string }) => (
                    <motion.div
                      key={product._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <Link
                        href={`/product/${product._id}`}
                        onClick={onClose}
                        className="group flex gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-transparent hover:border-charcoal/10"
                      >
                        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-cream">
                          <Image
                            src={product.media[0]?.url || "/placeholder.jpg"}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex flex-col justify-center">
                          <span className="text-[10px] uppercase tracking-widest text-terracotta mb-1">{product.category}</span>
                          <h4 className="font-serif text-lg italic text-charcoal mb-1 line-clamp-1">{product.name}</h4>
                          <span className="text-sm text-charcoal/60">₹{product.price.toLocaleString()}</span>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              ) : searchQuery.length > 1 ? (
                <div className="text-center py-20">
                  <p className="font-serif text-2xl italic text-charcoal/40">No products found for "{searchQuery}"</p>
                  <button
                    onClick={() => setSearchQuery("")}
                    className="mt-4 text-charcoal border-b border-charcoal/20 hover:border-charcoal text-sm uppercase tracking-widest transition-colors"
                  >
                    Clear Search
                  </button>
                </div>
              ) : null}
            </div>
          </div>

          {/* Footer Info */}
          <div className="px-6 py-4 md:px-12 bg-white border-t border-cream flex items-center justify-between">
            <p className="text-[10px] uppercase tracking-widest text-charcoal/40">
              {filteredProducts.length > 0 ? `Showing results for ${searchQuery}` : "Start typing to search..."}
            </p>
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-charcoal/30" />
              <span className="text-[10px] uppercase tracking-widest text-charcoal/40">Complimentary Shipping on all orders</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
