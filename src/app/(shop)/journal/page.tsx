"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const articles = [
  {
    id: 1,
    title: "The Art of Layering Fragrances",
    category: "Masterclass",
    date: "October 12, 2024",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
    excerpt: "Discover how to combine different olfactory notes to create a signature scent that is uniquely yours."
  },
  {
    id: 2,
    title: "In Search of the Perfect Oud",
    category: "Ingredients",
    date: "September 28, 2024",
    image: "https://images.unsplash.com/photo-1611078709863-18e957388102?w=800&q=80",
    excerpt: "Journey with us to the heart of Assam as we source the rare agarwood used in our Midnight Oud."
  },
  {
    id: 3,
    title: "An Interview with Our Master Perfumer",
    category: "Behind the Scenes",
    date: "September 15, 2024",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&q=80",
    excerpt: "Elise Guichard discusses her inspiration behind the creation of Velvet Rose & Peony."
  },
  {
    id: 4,
    title: "How to Make Your Perfume Last Longer",
    category: "Tips & Tricks",
    date: "August 30, 2024",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
    excerpt: "Expert advice on application techniques and storage to maximize the longevity of your fine fragrances."
  }
];

export default function JournalPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-charcoal mb-6"
          >
            The <span className="italic">Journal</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans text-charcoal/60 max-w-2xl mx-auto text-lg"
          >
            Stories, insights, and musings from the world of ZYOVEL Perfumes and the art of fine perfumery.
          </motion.p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {articles.map((article, index) => (
            <motion.article 
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer flex flex-col gap-6"
            >
              <div className="overflow-hidden rounded-2xl aspect-[16/10] bg-warm-white">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-4 mb-3">
                  <span className="font-sans text-xs uppercase tracking-widest text-sage">{article.category}</span>
                  <span className="w-1 h-1 rounded-full bg-charcoal/30" />
                  <span className="font-sans text-xs text-charcoal/50">{article.date}</span>
                </div>
                <h2 className="font-serif text-3xl text-charcoal mb-3 group-hover:text-sage transition-colors">
                  {article.title}
                </h2>
                <p className="font-sans text-charcoal/70 leading-relaxed mb-6">
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-2 font-sans text-sm uppercase tracking-widest text-charcoal font-medium group-hover:text-sage transition-colors">
                  Read Article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
