"use client";
import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Filter, ChevronDown, Sparkles } from "lucide-react";
import { ProductCard } from "@/src/components/ui/ProductCard";
import { categories as mockCategories } from "@/src/lib/mockData";

export default function CollectionsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (data.success) {
          setProducts(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch collection:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result = result.filter(p => p.badge === "New").concat(result.filter(p => p.badge !== "New"));
        break;
      default:
        // featured - keep original order
        break;
    }

    return result;
  }, [products, selectedCategory, sortBy]);

  return (
    <div className="pt-32 pb-24 bg-warm-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-charcoal mb-6"
          >
            The <span className="italic">Collection</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans text-charcoal/60 max-w-2xl mx-auto text-lg"
          >
            Discover our complete range of luxury fine fragrances, crafted with the world's most precious raw materials.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar / Filters */}
          <div className="lg:w-1/4">
            <div className="sticky top-32">
              <div className="flex items-center justify-between lg:hidden mb-6">
                <h3 className="font-sans text-sm uppercase tracking-widest font-semibold text-charcoal">Filters</h3>
                <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="p-2">
                  <Filter className="h-5 w-5 text-charcoal" />
                </button>
              </div>

              <div className={`flex-col gap-10 ${isFilterOpen ? 'flex' : 'hidden lg:flex'}`}>
                {/* Categories */}
                <div>
                  <h3 className="font-sans text-sm uppercase tracking-widest font-semibold text-charcoal mb-6 pb-4 border-b border-charcoal/10">
                    Fragrance Family
                  </h3>
                  <div className="flex flex-col gap-4">
                    <button 
                      onClick={() => setSelectedCategory(null)}
                      className={`text-left font-sans text-sm transition-colors ${selectedCategory === null ? 'text-charcoal font-medium' : 'text-charcoal/60 hover:text-charcoal'}`}
                    >
                      All Fragrances
                    </button>
                    {mockCategories.map((cat) => (
                      <button 
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.name)}
                        className={`text-left font-sans text-sm transition-colors ${selectedCategory === cat.name ? 'text-charcoal font-medium' : 'text-charcoal/60 hover:text-charcoal'}`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort (Mobile/Tablet only, Desktop has it in top bar) */}
                <div className="lg:hidden">
                  <h3 className="font-sans text-sm uppercase tracking-widest font-semibold text-charcoal mb-6 pb-4 border-b border-charcoal/10">
                    Sort By
                  </h3>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full bg-transparent border border-charcoal/20 p-3 font-sans text-sm text-charcoal focus:outline-none focus:border-charcoal"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest Arrivals</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:w-3/4">
            {/* Top Bar (Desktop) */}
            <div className="hidden lg:flex items-center justify-between mb-8 pb-4 border-b border-charcoal/10">
              <p className="font-sans text-sm text-charcoal/60">
                {loading ? 'Preparing inventory...' : `Showing ${filteredAndSortedProducts.length} fragrances`}
              </p>
              <div className="flex items-center gap-4">
                <span className="font-sans text-sm uppercase tracking-widest text-charcoal/60">Sort By:</span>
                <div className="relative">
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-transparent pr-8 py-1 font-sans text-sm text-charcoal font-medium focus:outline-none cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest Arrivals</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                  <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Grid */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="aspect-[4/5] bg-charcoal/5 rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : filteredAndSortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                {filteredAndSortedProducts.map((product, index) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 flex flex-col items-center">
                <Sparkles className="h-10 w-10 text-gold mb-4 opacity-20" />
                <p className="font-serif text-2xl text-charcoal mb-4">The vault is currently empty.</p>
                <p className="font-sans text-charcoal/60">Try adjusting your filters to discover other creations.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
