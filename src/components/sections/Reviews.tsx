"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ReviewCard } from "@/src/components/ui/ReviewCard";
import { reviews as dummyReviews } from "@/src/lib/mockData";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

export function Reviews() {
  const [dbTestimonials, setDbTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await fetch('/api/testimonials');
        const data = await res.json();
        if (data.success && data.data.length > 0) {
          setDbTestimonials(data.data.filter((t: any) => t.isActive));
        }
      } catch (error) {
        console.error('Failed to fetch testimonials:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  // Use DB testimonials if available (including seeded ones), otherwise fallback to hardcoded
  const reviews = dbTestimonials.length > 0 ? dbTestimonials : dummyReviews;

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  if (loading && dbTestimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-24 bg-cream overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">
            Loved by <span className="italic">50,000+</span> Customers
          </h2>
          <p className="font-sans text-charcoal/60">Real results from real rituals.</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden relative pb-4">
            <motion.div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {reviews.map((review: any, idx: number) => {
                // Determine if this is a DB review or a Mock review
                const isDbReview = !!review._id;
                
                // Map fields correctly for ReviewCard
                const cardData = isDbReview ? {
                  id: review._id,
                  name: review.name,
                  quote: review.content,
                  location: review.role || "Verified Buyer",
                  rating: review.rating || 5,
                  avatar: review.image || "",
                  product: "Featured Experience"
                } : review;

                return (
                  <div key={review._id || review.id || idx} className="w-full flex-shrink-0 px-4">
                    <ReviewCard review={cardData} featured={true} />
                  </div>
                );
              })}
            </motion.div>
          </div>
          
          <button 
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-12 p-3 bg-white rounded-full shadow-md text-charcoal hover:bg-charcoal hover:text-white transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-12 p-3 bg-white rounded-full shadow-md text-charcoal hover:bg-charcoal hover:text-white transition-colors z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? "bg-charcoal w-6" : "bg-charcoal/20"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
