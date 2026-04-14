import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Heart, ChevronDown, ChevronUp, Truck, ShieldCheck, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { products } from "../lib/mockData";
import { useCart } from "../context/CartContext";

export function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(products.find(p => p.id === id));
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>("story");
  const { addToCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
    setProduct(products.find(p => p.id === id));
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-warm-white pt-32">
        <h1 className="font-serif text-4xl text-charcoal mb-4">Product Not Found</h1>
        <Link to="/collections">
          <Button variant="luxuryOutline">Return to Collections</Button>
        </Link>
      </div>
    );
  }

  const toggleAccordion = (section: string) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  return (
    <div className="pt-32 pb-24 bg-warm-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-charcoal/60 mb-12">
          <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
          <span>/</span>
          <Link to="/collections" className="hover:text-charcoal transition-colors">Collections</Link>
          <span>/</span>
          <span className="text-charcoal font-medium">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left: Image Gallery */}
          <div className="lg:w-1/2">
            <div className="sticky top-32">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream"
              >
                {product.badge && (
                  <div className="absolute left-6 top-6 z-10">
                    <Badge variant={product.badge === "New" ? "secondary" : "default"} className="px-4 py-1 text-sm">
                      {product.badge}
                    </Badge>
                  </div>
                )}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="lg:w-1/2 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-sans text-sm uppercase tracking-widest text-sage font-medium">
                  {product.category} Family
                </span>
                <div className="flex items-center gap-2">
                  <div className="flex text-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                    ))}
                  </div>
                  <span className="font-sans text-sm text-charcoal/60 underline cursor-pointer">
                    {product.reviews} Reviews
                  </span>
                </div>
              </div>

              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-8">
                <span className="font-sans text-2xl text-charcoal font-medium">₹{product.price.toLocaleString('en-IN')}</span>
                {product.originalPrice && (
                  <span className="font-sans text-lg text-charcoal/50 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                )}
              </div>

              <p className="font-sans text-charcoal/80 text-lg leading-relaxed mb-10">
                {product.description}
              </p>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button 
                  variant="luxury" 
                  className="flex-1 py-6 text-sm"
                  onClick={() => addToCart(product.id)}
                >
                  Add to Cart — ₹{product.price.toLocaleString('en-IN')}
                </Button>
                <Button 
                  variant="outline" 
                  className={`py-6 px-6 rounded-none border-charcoal transition-colors ${isWishlisted ? 'bg-charcoal text-cream' : 'text-charcoal hover:bg-charcoal hover:text-cream'}`}
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 mb-16 py-6 border-y border-charcoal/10">
                <div className="flex items-center gap-3 text-charcoal/80">
                  <Truck className="h-5 w-5 text-sage" />
                  <span className="font-sans text-sm">Complimentary Shipping</span>
                </div>
                <div className="flex items-center gap-3 text-charcoal/80">
                  <ShieldCheck className="h-5 w-5 text-sage" />
                  <span className="font-sans text-sm">Authenticity Guaranteed</span>
                </div>
              </div>

              {/* Accordions */}
              <div className="flex flex-col border-t border-charcoal/10">
                {/* Story Accordion */}
                <div className="border-b border-charcoal/10">
                  <button 
                    className="w-full py-6 flex items-center justify-between focus:outline-none"
                    onClick={() => toggleAccordion("story")}
                  >
                    <span className="font-sans text-sm uppercase tracking-widest font-semibold text-charcoal">The Story</span>
                    {activeAccordion === "story" ? <ChevronUp className="h-5 w-5 text-charcoal" /> : <ChevronDown className="h-5 w-5 text-charcoal" />}
                  </button>
                  <AnimatePresence>
                    {activeAccordion === "story" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 font-sans text-charcoal/70 leading-relaxed">
                          {product.longDescription}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Notes Accordion */}
                <div className="border-b border-charcoal/10">
                  <button 
                    className="w-full py-6 flex items-center justify-between focus:outline-none"
                    onClick={() => toggleAccordion("notes")}
                  >
                    <span className="font-sans text-sm uppercase tracking-widest font-semibold text-charcoal">Olfactory Notes</span>
                    {activeAccordion === "notes" ? <ChevronUp className="h-5 w-5 text-charcoal" /> : <ChevronDown className="h-5 w-5 text-charcoal" />}
                  </button>
                  <AnimatePresence>
                    {activeAccordion === "notes" && product.notes && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 flex flex-col gap-4">
                          <div>
                            <span className="font-sans text-xs uppercase tracking-widest text-charcoal/50 block mb-1">Top Notes</span>
                            <span className="font-sans text-charcoal/80">{product.notes.top}</span>
                          </div>
                          <div>
                            <span className="font-sans text-xs uppercase tracking-widest text-charcoal/50 block mb-1">Heart Notes</span>
                            <span className="font-sans text-charcoal/80">{product.notes.heart}</span>
                          </div>
                          <div>
                            <span className="font-sans text-xs uppercase tracking-widest text-charcoal/50 block mb-1">Base Notes</span>
                            <span className="font-sans text-charcoal/80">{product.notes.base}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Ingredients Accordion */}
                <div className="border-b border-charcoal/10">
                  <button 
                    className="w-full py-6 flex items-center justify-between focus:outline-none"
                    onClick={() => toggleAccordion("ingredients")}
                  >
                    <span className="font-sans text-sm uppercase tracking-widest font-semibold text-charcoal">Ingredients & Care</span>
                    {activeAccordion === "ingredients" ? <ChevronUp className="h-5 w-5 text-charcoal" /> : <ChevronDown className="h-5 w-5 text-charcoal" />}
                  </button>
                  <AnimatePresence>
                    {activeAccordion === "ingredients" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 font-sans text-charcoal/70 leading-relaxed text-sm">
                          Alcohol Denat., Parfum (Fragrance), Aqua (Water), Linalool, Limonene, Coumarin, Citronellol, Geraniol, Citral, Farnesol. <br/><br/>
                          Store in a cool, dry place away from direct sunlight. Flammable until dry. Do not use near fire, flame, or heat.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
