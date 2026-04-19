"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Star, Heart, ChevronDown, ChevronUp, Truck, 
  ShieldCheck, Sparkles, Play, AlertTriangle,
  MessageSquare, User, CheckCircle2, Send, Loader2
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Badge } from "@/src/components/ui/Badge";
import { ProductCard } from "@/src/components/ui/ProductCard";
import { useCart } from "@/src/context/CartContext";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeMedia, setActiveMedia] = useState<{ url: string; type: 'image' | 'video' } | null>(null);
  const [activeAccordion, setActiveAccordion] = useState<string | null>("story");
  
  // Reviews state
  const [reviews, setReviews] = useState<any[]>([]);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({ userName: '', userEmail: '', rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        if (data.success) {
          const prod = data.data;
          setProduct(prod);
          
          // Initial media setup
          if (prod.media && prod.media.length > 0) {
            setActiveMedia(prod.media[0]);
          } else {
            const fallbackImages = prod.images || (prod.image ? [prod.image] : []);
            if (fallbackImages.length > 0) {
              setActiveMedia({ url: fallbackImages[0], type: 'image' });
            } else if (prod.videos && prod.videos.length > 0) {
              setActiveMedia({ url: prod.videos[0], type: 'video' });
            }
          }

          // Fetch reviews and related products in parallel
          fetchReviews();
          fetchRelated();
        }
      } catch (error) {
        console.error('Failed to fetch fragrance details:', error);
      } finally {
        setLoading(false);
      }
    };

    const fetchReviews = async () => {
      try {
        const res = await fetch(`/api/reviews/product/${id}`);
        const data = await res.json();
        if (data.success) setReviews(data.data);
      } catch (error) {
        console.error('Failed to fetch reviews:', error);
      }
    };

    const fetchRelated = async () => {
      try {
        const res = await fetch(`/api/products/related/${id}`);
        const data = await res.json();
        if (data.success) setRelatedProducts(data.data);
      } catch (error) {
        console.error('Failed to fetch related products:', error);
      }
    };

    if (id) fetchData();
  }, [id]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...reviewForm, productId: id }),
      });
      const data = await res.json();
      if (data.success) {
        setReviewSuccess(true);
        setReviewForm({ userName: '', userEmail: '', rating: 5, comment: '' });
        setTimeout(() => {
          setIsReviewModalOpen(false);
          setReviewSuccess(false);
        }, 3000);
      }
    } catch (error) {
      console.error('Review submission failed:', error);
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading && !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-warm-white pt-32">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sage mb-4" />
        <p className="font-sans text-charcoal/40 uppercase tracking-[0.2em] text-xs">Unveiling Scent Profile...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-warm-white pt-32">
        <Sparkles className="h-12 w-12 text-gold opacity-20 mb-6" />
        <h1 className="font-serif text-4xl text-charcoal mb-4">The Scent was not found</h1>
        <Link href="/collections"><Button variant="luxuryOutline">Return to Collections</Button></Link>
      </div>
    );
  }

  const toggleAccordion = (section: string) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  const mediaList = product.media && product.media.length > 0 
    ? product.media 
    : [
        ...(product.images || (product.image ? [product.image] : [])).map((url: string) => ({ url, type: 'image' })),
        ...(product.videos || []).map((url: string) => ({ url, type: 'video' }))
      ];

  return (
    <div className="pt-32 pb-24 bg-warm-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-charcoal/60 mb-12">
          <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-charcoal transition-colors">Collections</Link>
          <span>/</span>
          <span className="text-charcoal font-medium">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-32">
          {/* Left: Gallery */}
          <div className="lg:w-1/2 flex flex-col md:flex-row gap-6">
            <div className="flex md:flex-col gap-4 order-2 md:order-1 overflow-x-auto md:overflow-y-auto max-h-[600px] no-scrollbar">
              {mediaList.map((item: any, idx: number) => (
                <button key={`${item.url}-${idx}`} onClick={() => setActiveMedia(item)} className={`relative flex-shrink-0 w-20 h-24 rounded-lg overflow-hidden border-2 transition-all ${activeMedia?.url === item.url ? 'border-sage shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`} >
                  {item.type === 'image' ? <img src={item.url} className={`w-full h-full object-cover ${product.isSoldOut ? 'grayscale' : ''}`} /> : <div className="w-full h-full bg-charcoal/5 flex items-center justify-center"><Play className="h-6 w-6 text-charcoal/40" /></div>}
                </button>
              ))}
            </div>
            <div className="flex-1 order-1 md:order-2">
              <div className="sticky top-32">
                <AnimatePresence mode="wait">
                  <motion.div key={activeMedia?.url} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream shadow-2xl">
                    {product.isSoldOut && <div className="absolute inset-0 z-20 bg-charcoal/20 backdrop-blur-[2px] flex items-center justify-center"><Badge variant="outline" className="bg-white text-terracotta border-terracotta px-8 py-2 text-lg font-serif italic shadow-xl">Sold Out</Badge></div>}
                    {!product.isSoldOut && product.badge && <div className="absolute left-6 top-6 z-10"><Badge variant={product.badge === "New" ? "secondary" : "default"} className="px-4 py-1 text-sm">{product.badge}</Badge></div>}
                    {activeMedia?.type === 'video' ? <video src={activeMedia.url} autoPlay muted loop controls className={`w-full h-full object-cover ${product.isSoldOut ? 'grayscale contrast-75' : ''}`} /> : <img src={activeMedia?.url} alt={product.name} className={`w-full h-full object-cover ${product.isSoldOut ? 'grayscale contrast-75' : ''}`} />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right: Info */}
          <div className="lg:w-1/2 flex flex-col">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
              <div className="flex items-center justify-between mb-4">
                <span className="font-sans text-sm uppercase tracking-widest text-sage font-medium">{product.category} Family</span>
                <div className="flex items-center gap-2">
                  <div className="flex text-gold">
                    {[...Array(5)].map((_, i) => (<Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating || 0) ? 'fill-current' : ''}`} />))}
                  </div>
                  <span className="font-sans text-sm text-charcoal/60 underline cursor-pointer">{product.reviews || 0} Reviews</span>
                </div>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-8">
                <span className={`font-sans text-2xl font-medium ${product.isSoldOut ? 'text-charcoal/40' : 'text-charcoal'}`}>₹{product.price.toLocaleString('en-IN')}</span>
                {product.originalPrice && (<span className="font-sans text-lg text-charcoal/50 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>)}
              </div>
              <p className="font-sans text-charcoal/80 text-lg leading-relaxed mb-10">{product.description}</p>
              
              <div className="space-y-6 mb-12">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant={product.isSoldOut ? "outline" : "luxury"} className={`flex-1 py-6 text-sm ${product.isSoldOut ? 'opacity-50 cursor-not-allowed' : ''}`} disabled={product.isSoldOut} onClick={() => !product.isSoldOut && addToCart(product._id || product.id)}>
                    {product.isSoldOut ? 'Temporarily Out of Stock' : `Add to Cart — ₹${product.price.toLocaleString('en-IN')}`}
                  </Button>
                  <Button variant="outline" className={`py-6 px-6 rounded-none border-charcoal transition-colors ${isWishlisted ? 'bg-charcoal text-cream' : 'text-charcoal hover:bg-charcoal hover:text-cream'}`} onClick={() => setIsWishlisted(!isWishlisted)}>
                    <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  </Button>
                </div>
              </div>

              <div className="flex flex-col border-t border-charcoal/10 overflow-hidden">
                <div className="border-b border-charcoal/10">
                  <button className="w-full py-6 flex items-center justify-between focus:outline-none" onClick={() => toggleAccordion("story")}>
                    <span className="font-sans text-sm uppercase tracking-widest font-semibold text-charcoal">The Story</span>
                    {activeAccordion === "story" ? <ChevronUp className="h-5 w-5 text-charcoal" /> : <ChevronDown className="h-5 w-5 text-charcoal" />}
                  </button>
                  <AnimatePresence>{activeAccordion === "story" && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="pb-6 font-sans text-charcoal/70 leading-relaxed">{product.longDescription}</p></motion.div>)}</AnimatePresence>
                </div>
                <div className="border-b border-charcoal/10">
                  <button className="w-full py-6 flex items-center justify-between focus:outline-none" onClick={() => toggleAccordion("notes")}>
                    <span className="font-sans text-sm uppercase tracking-widest font-semibold text-charcoal">Olfactory Notes</span>
                    {activeAccordion === "notes" ? <ChevronUp className="h-5 w-5 text-charcoal" /> : <ChevronDown className="h-5 w-5 text-charcoal" />}
                  </button>
                  <AnimatePresence>{activeAccordion === "notes" && product.notes && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><div className="pb-6 flex flex-col gap-4">
                    <div><span className="font-sans text-xs uppercase tracking-widest text-charcoal/50 block mb-1">Top Notes</span><span className="font-sans text-charcoal/80">{product.notes.top}</span></div>
                    <div><span className="font-sans text-xs uppercase tracking-widest text-charcoal/50 block mb-1">Heart Notes</span><span className="font-sans text-charcoal/80">{product.notes.heart}</span></div>
                    <div><span className="font-sans text-xs uppercase tracking-widest text-charcoal/50 block mb-1">Base Notes</span><span className="font-sans text-charcoal/80">{product.notes.base}</span></div>
                  </div></motion.div>)}</AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* RELATED PRODUCTS SECTION */}
        {relatedProducts.length > 0 && (
          <section className="mt-32 pt-16 border-t border-charcoal/10">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="font-serif text-4xl text-charcoal italic mb-2">You May Also Envy</h2>
                <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-bold">Similar scent profiles from our private collection</p>
              </div>
              <Link href="/collections" className="text-[10px] uppercase tracking-widest font-bold text-charcoal/60 hover:text-charcoal transition-colors border-b border-charcoal/20 pb-1">View All</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p, idx) => (
                <motion.div key={p._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* REVIEWS SECTION */}
        <section className="mt-32 pt-16 border-t border-charcoal/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl text-charcoal italic mb-4">The Experience</h2>
              <div className="flex items-center gap-4">
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (<Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating || 0) ? 'fill-current' : 'opacity-20'}`} />))}
                </div>
                <span className="font-sans text-lg font-medium text-charcoal">{product.rating?.toFixed(1) || '0.0'} / 5.0</span>
                <span className="font-sans text-charcoal/40 text-sm tracking-widest uppercase">({product.reviews || 0} Testimonials)</span>
              </div>
            </div>
            <Button variant="luxuryOutline" className="px-10" onClick={() => setIsReviewModalOpen(true)}>
              Share Your Scent Journey
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.length > 0 ? reviews.map((review, idx) => (
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} key={review._id} className="bg-cream/40 p-8 rounded-2xl border border-charcoal/5">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-sage/20 flex items-center justify-center text-sage"><User className="h-5 w-5" /></div>
                    <div>
                      <p className="font-sans font-bold text-charcoal text-sm">{review.userName}</p>
                      <p className="text-[10px] text-charcoal/40 uppercase tracking-widest">{new Date(review.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex text-gold">
                    {[...Array(5)].map((_, i) => (<Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-current' : 'opacity-20'}`} />))}
                  </div>
                </div>
                <p className="font-serif text-lg italic text-charcoal/80 mb-6 leading-relaxed">"{review.comment}"</p>
                
                {review.adminReply && (
                  <div className="mt-6 pt-6 border-t border-charcoal/10">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-sage mb-2 flex items-center gap-1.5"><CheckCircle2 className="h-3 w-3" /> Concierge Reply</p>
                    <p className="font-sans text-sm text-charcoal/60 italic leading-relaxed">{review.adminReply}</p>
                  </div>
                )}
              </motion.div>
            )) : (
              <div className="col-span-full py-20 bg-cream/20 rounded-3xl border-2 border-dashed border-charcoal/5 flex flex-col items-center justify-center text-charcoal/20">
                <MessageSquare className="h-12 w-12 mb-4 opacity-50" />
                <p className="font-serif text-xl italic text-center">Be the first to describe this olfactory tapestry</p>
              </div>
            )}
          </div>
        </section>

        {/* REVIEW MODAL */}
        <AnimatePresence>
          {isReviewModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsReviewModalOpen(false)} className="absolute inset-0 bg-charcoal/60 backdrop-blur-md" />
              <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl p-10 overflow-hidden">
                {reviewSuccess ? (
                  <div className="text-center py-12">
                    <div className="h-20 w-20 bg-sage/10 rounded-full flex items-center justify-center mx-auto mb-6 text-sage"><CheckCircle2 className="h-12 w-12" /></div>
                    <h3 className="font-serif text-3xl text-charcoal mb-4 italic">Testimonial Sent</h3>
                    <p className="font-sans text-charcoal/60 leading-relaxed">Your experience has been logged in our archives. It will be showcased upon verification by our concierge.</p>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h3 className="font-serif text-3xl text-charcoal italic mb-2">Share Your Experience</h3>
                      <p className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Describe the olfactory journey of {product.name}</p>
                    </div>

                    <form onSubmit={handleReviewSubmit} className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Your Name</label>
                          <input required type="text" value={reviewForm.userName} onChange={e => setReviewForm({...reviewForm, userName: e.target.value})} className="w-full bg-cream/20 border border-charcoal/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-sage/20 transition-all font-sans text-sm" placeholder="e.g. Arabella Vance" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Your Email</label>
                          <input required type="email" value={reviewForm.userEmail} onChange={e => setReviewForm({...reviewForm, userEmail: e.target.value})} className="w-full bg-cream/20 border border-charcoal/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-sage/20 transition-all font-sans text-sm" placeholder="arabella@vella.com" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">Scent Rating</label>
                        <div className="flex gap-2">
                          {[1,2,3,4,5].map((num) => (
                            <button key={num} type="button" onClick={() => setReviewForm({...reviewForm, rating: num})} className={`p-2 rounded-lg transition-all ${reviewForm.rating >= num ? 'text-gold fill-gold' : 'text-charcoal/20'}`}>
                              <Star className={`h-8 w-8 ${reviewForm.rating >= num ? 'fill-current' : ''}`} />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-charcoal/40 font-bold">The Experience</label>
                        <textarea required value={reviewForm.comment} onChange={e => setReviewForm({...reviewForm, comment: e.target.value})} className="w-full bg-cream/20 border border-charcoal/10 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-sage/20 transition-all font-sans text-sm h-32 resize-none" placeholder="How does it make you feel?..." />
                      </div>

                      <div className="flex items-center gap-4 pt-4">
                        <button type="button" onClick={() => setIsReviewModalOpen(false)} className="flex-1 py-4 text-[10px] uppercase tracking-widest font-bold text-charcoal/40 hover:text-charcoal transition-colors">Retract</button>
                        <button type="submit" disabled={submittingReview} className="flex-[2] py-4 bg-charcoal text-cream rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-black transition-all shadow-lg flex items-center justify-center gap-2">
                          {submittingReview ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Send className="h-4 w-4" /> Seal Testimonial</>}
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
