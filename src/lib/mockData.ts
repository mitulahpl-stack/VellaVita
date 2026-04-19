export const products = [
  {
    id: "p1",
    name: "Midnight Oud",
    price: 14500,
    originalPrice: 16500,
    rating: 4.9,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
    badge: "Bestseller",
    description: "A rich, hypnotic blend of rare agarwood, dark amber, and smoky incense.",
    category: "Woody",
    longDescription: "Midnight Oud is an olfactory journey into the heart of the Arabian desert. It opens with a striking blast of spicy saffron and black pepper, melting into a luxurious heart of Turkish rose and rare agarwood. The dry down is a mesmerizing blend of dark amber, smoky incense, and warm leather that lingers on the skin for hours.",
    notes: {
      top: "Saffron, Black Pepper, Cardamom",
      heart: "Agarwood (Oud), Turkish Rose, Patchouli",
      base: "Dark Amber, Incense, Leather, Sandalwood"
    }
  },
  {
    id: "p2",
    name: "Velvet Rose & Peony",
    price: 11500,
    rating: 4.8,
    reviews: 95,
    image: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=800&q=80",
    badge: "New",
    description: "A modern floral masterpiece blooming with Damask rose and soft peony.",
    category: "Floral",
    longDescription: "A modern interpretation of a classic floral, Velvet Rose & Peony captures the essence of a blooming garden at dawn. The fragrance opens with sparkling pink pepper and juicy mandarin, leading to a lush heart of Damask rose and delicate peony. A soft, musky base ensures a romantic and elegant trail.",
    notes: {
      top: "Pink Pepper, Mandarin, Lychee",
      heart: "Damask Rose, Peony, Jasmine Petals",
      base: "White Musk, Cedarwood, Vanilla"
    }
  },
  {
    id: "p3",
    name: "Bergamot Breeze",
    price: 9500,
    rating: 5.0,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&q=80",
    description: "Crisp Calabrian bergamot mixed with sea salt and fresh citrus notes.",
    category: "Fresh",
    longDescription: "Bergamot Breeze is a breath of fresh air on the Amalfi coast. It bursts open with zesty Calabrian bergamot and bitter orange, tempered by a heart of aromatic rosemary and sea salt. The base of vetiver and sun-drenched woods grounds this incredibly uplifting and vibrant scent.",
    notes: {
      top: "Calabrian Bergamot, Bitter Orange, Lemon",
      heart: "Sea Salt, Rosemary, Neroli",
      base: "Vetiver, Sun-drenched Woods, White Musk"
    }
  },
  {
    id: "p4",
    name: "Sandalwood Noir",
    price: 12500,
    originalPrice: 14500,
    rating: 4.7,
    reviews: 84,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
    description: "Deep, creamy sandalwood layered with spicy cardamom and vanilla.",
    category: "Woody",
    longDescription: "An intimate and intoxicating woody fragrance. Sandalwood Noir highlights the creamy, milky facets of Australian sandalwood, contrasting it with the sharp spice of cardamom and the sweet warmth of Madagascar vanilla. It is a sophisticated, skin-hugging scent that feels both comforting and deeply sensual.",
    notes: {
      top: "Cardamom, Violet Leaf, Bergamot",
      heart: "Australian Sandalwood, Iris, Papyrus",
      base: "Madagascar Vanilla, Amber, Cedarwood"
    }
  },
  {
    id: "p5",
    name: "Jasmine Blanc",
    price: 10500,
    rating: 4.9,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80",
    badge: "Bestseller",
    description: "Pure white jasmine blossoms intertwined with warm musk.",
    category: "Floral",
    longDescription: "Jasmine Blanc is an ode to the queen of white flowers. We capture the jasmine flower at the peak of its bloom, blending its intoxicating sweetness with the fresh greenness of its leaves. A touch of ylang-ylang adds exotic depth, while a base of warm musk creates a seductive, lingering finish.",
    notes: {
      top: "Green Leaves, Bergamot, Pear",
      heart: "Sambac Jasmine, Ylang-Ylang, Tuberose",
      base: "Warm Musk, Vanilla, Sandalwood"
    }
  },
  {
    id: "p6",
    name: "Amber Elixir",
    price: 15500,
    rating: 4.8,
    reviews: 112,
    image: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=800&q=80",
    description: "A sensual, long-lasting fragrance featuring golden amber and tonka bean.",
    category: "Oriental",
    longDescription: "Amber Elixir is liquid gold. This opulent oriental fragrance is built around a decadent accord of golden amber, sweet tonka bean, and rich benzoin. Hints of cinnamon and clove add a spicy warmth, making it the perfect signature scent for evening wear and special occasions.",
    notes: {
      top: "Cinnamon, Clove, Orange Blossom",
      heart: "Golden Amber, Labdanum, Rose",
      base: "Tonka Bean, Benzoin, Patchouli"
    }
  }
];

export const categories = [
  {
    id: "c1",
    name: "Floral",
    image: "https://images.unsplash.com/photo-1507027682794-35e6c12ad5b4?w=800&q=80",
  },
  {
    id: "c2",
    name: "Woody",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80",
  },
  {
    id: "c3",
    name: "Oriental",
    image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=800&q=80",
  },
  {
    id: "c4",
    name: "Fresh",
    image: "https://images.unsplash.com/photo-1507027682794-35e6c12ad5b4?w=800&q=80",
  }
];

export const reviews = [
  {
    id: "r1",
    name: "Priya S.",
    location: "Mumbai",
    rating: 5,
    quote: "Midnight Oud is absolutely mesmerizing. The sillage is incredible and I get compliments all day long.",
    product: "Midnight Oud",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80"
  },
  {
    id: "r2",
    name: "Elena M.",
    location: "London",
    rating: 5,
    quote: "I've collected many niche perfumes, but ZYOVEL Perfumes's blends are unmatched. Velvet Rose is my signature scent.",
    product: "Velvet Rose & Peony"
  },
  {
    id: "r3",
    name: "Aisha K.",
    location: "Dubai",
    rating: 5,
    quote: "Beautiful packaging, incredible longevity, and scents that evolve beautifully on the skin.",
    product: "Amber Elixir"
  },
  {
    id: "r4",
    name: "Sarah J.",
    location: "New York",
    rating: 4,
    quote: "Bergamot Breeze is the perfect everyday fresh scent. It instantly lifts my mood.",
    product: "Bergamot Breeze"
  },
  {
    id: "r5",
    name: "Meera R.",
    location: "Delhi",
    rating: 5,
    quote: "The complexity of Sandalwood Noir is stunning. It's warm, spicy, and incredibly luxurious.",
    product: "Sandalwood Noir"
  }
];

export const instagramImages = [
  "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
  "https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=800&q=80",
  "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&q=80",
  "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
  "https://images.unsplash.com/photo-1592914610354-fd354ea45e48?w=800&q=80",
  "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=800&q=80"
];
