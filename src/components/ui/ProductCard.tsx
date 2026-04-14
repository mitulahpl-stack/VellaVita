import { useState } from "react";
import { Heart, Star } from "lucide-react";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    rating: number;
    reviews: number;
    image: string;
    badge?: string;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addToCart } = useCart();

  return (
    <div 
      className="group relative flex flex-col gap-4 rounded-2xl bg-cream p-4 transition-all duration-300 hover:shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-warm-white block">
        {product.badge && (
          <div className="absolute left-3 top-3 z-10">
            <Badge variant={product.badge === "New" ? "secondary" : "default"}>
              {product.badge}
            </Badge>
          </div>
        )}
        
        <button 
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm transition-transform hover:scale-110"
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-terracotta text-terracotta' : 'text-charcoal'}`} />
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        <div className={`absolute bottom-0 left-0 w-full p-4 transition-transform duration-300 ${isHovered ? 'translate-y-0' : 'translate-y-full'}`}>
          <Button 
            className="w-full bg-charcoal text-white hover:bg-charcoal/90"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product.id);
            }}
          >
            Add to Cart
          </Button>
        </div>
      </Link>

      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1">
          <div className="flex text-gold">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
            ))}
          </div>
          <span className="text-xs text-charcoal/60">({product.reviews})</span>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-lg font-medium text-charcoal hover:text-sage transition-colors">{product.name}</h3>
        </Link>
        
        <div className="flex items-center gap-2">
          <span className="font-sans text-sm font-medium">₹{product.price.toLocaleString('en-IN')}</span>
          {product.originalPrice && (
            <span className="font-sans text-sm text-charcoal/50 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
          )}
        </div>
      </div>
    </div>
  );
}
