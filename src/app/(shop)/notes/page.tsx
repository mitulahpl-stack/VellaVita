"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";

const notes = [
  {
    name: "Oud Wood",
    origin: "Assam, India",
    description: "Known as 'liquid gold', our oud is sustainably harvested from the heartwood of Aquilaria trees. It provides a deeply complex, smoky, and resinous base that anchors our most luxurious fragrances.",
    image: "https://images.unsplash.com/photo-1602615576820-ea14cf3e476a?w=800&q=80"
  },
  {
    name: "Damask Rose",
    origin: "Kazanlak, Bulgaria",
    description: "Hand-picked at dawn when their fragrance is most potent, these roses yield an absolute that is velvety, rich, and intensely romantic. It forms the beating heart of our floral compositions.",
    image: "https://images.unsplash.com/photo-1496062031456-07b8f162a322?w=800&q=80"
  },
  {
    name: "Calabrian Bergamot",
    origin: "Calabria, Italy",
    description: "Sun-drenched and hand-pressed, this 'prince of citrus' offers a sparkling, elegant top note that provides immediate freshness and perfectly balances deeper, woody accords.",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80"
  },
  {
    name: "Australian Sandalwood",
    origin: "Western Australia",
    description: "A creamy, milky wood note that imparts a profound sense of calm and sensuality. Our sandalwood is ethically sourced, ensuring the preservation of these ancient trees.",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80"
  }
];

export default function NotesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-24 bg-warm-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl text-charcoal mb-6"
          >
            Olfactory <span className="italic">Notes</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans text-charcoal/60 max-w-2xl mx-auto text-lg"
          >
            Explore the rare and precious raw materials that form the soul of ZYOVEL Perfumes fragrances. We source only the finest ingredients from around the globe.
          </motion.p>
        </div>

        {/* Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {notes.map((note, index) => (
            <motion.div 
              key={note.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex flex-col gap-6"
            >
              <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-cream">
                <img 
                  src={note.image} 
                  alt={note.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-serif text-3xl text-charcoal">{note.name}</h2>
                  <span className="font-sans text-xs uppercase tracking-widest text-sage">{note.origin}</span>
                </div>
                <p className="font-sans text-charcoal/70 leading-relaxed">
                  {note.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
