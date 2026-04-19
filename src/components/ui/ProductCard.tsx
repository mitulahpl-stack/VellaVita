"use client";
import { useState } from "react";
import { Heart, Star, ShoppingBag, AlertCircle } from "lucide-react";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { motion } from "framer-motion";
import Link from "next/link";
import { useCart } from "@/src/context/CartContext";

interface ProductCardProps {
  product: {
    id?: string;
    _id?: string;
    name: string;
    price: number;
    originalPrice?: number;
    rating: number;
    reviews: number;
    media?: { url: string; type: 'image' | 'video' }[];
    badge?: string;
    isSoldOut?: boolean;
    [key: string]: any; // for legacy fields
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addToCart } = useCart();
  const productId = product._id || product.id || "";
  const firstMediaImage = product.media?.find(m => m.type === 'image')?.url;
  const imageUrl = firstMediaImage || (product.images && product.images.length > 0 ? product.images[0] : (product.image || ""));

  return (
    <div 
      className="group relative flex flex-col gap-4 rounded-2xl bg-cream p-4 transition-all duration-300 hover:shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/product/${productId}`} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-warm-white block">
        {/* Badge or Sold Out Label */}
        <div className="absolute left-3 top-3 z-10 flex flex-col gap-2">
          {product.isSoldOut ? (
            <Badge variant="outline" className="bg-white/80 backdrop-blur-sm border-terracotta text-terracotta px-3 py-1 text-[10px] font-bold">
              Sold Out
            </Badge>
          ) : product.badge && (
            <Badge variant={product.badge === "New" ? "secondary" : "default"}>
              {product.badge}
            </Badge>
          )}
        </div>
        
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
          src={imageUrl}
          alt={product.name}
          className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${product.isSoldOut ? 'grayscale opacity-60' : ''}`}
          loading="lazy"
        />

        {/* Action Overlay */}
        <div className={`absolute bottom-0 left-0 w-full p-4 transition-transform duration-300 ${isHovered ? 'translate-y-0' : 'translate-y-full'}`}>
          {product.isSoldOut ? (
            <Button 
              disabled
              className="w-full bg-charcoal/40 text-white cursor-not-allowed flex items-center justify-center gap-2"
            >
              <AlertCircle className="h-4 w-4" /> Out of Stock
            </Button>
          ) : (
            <Button 
              className="w-full bg-charcoal text-white hover:bg-sage transition-colors flex items-center justify-center gap-2 group/btn"
              onClick={(e) => {
                e.preventDefault();
                addToCart(productId);
              }}
            >
              <ShoppingBag className="h-4 w-4 transition-transform group-hover/btn:scale-110" /> Add to Cart
            </Button>
          )}
        </div>
      </Link>

      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1">
          <div className="flex text-gold">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-3 w-3 ${i < Math.floor(product.rating || 0) ? 'fill-current' : ''}`} />
            ))}
          </div>
          <span className="text-xs text-charcoal/60">({product.reviews || 0})</span>
        </div>
        
        <Link href={`/product/${productId}`}>
          <h3 className="font-serif text-lg font-medium text-charcoal hover:text-sage transition-colors">{product.name}</h3>
        </Link>
        
        <div className="flex items-center gap-2">
          <span className={`font-sans text-sm font-medium ${product.isSoldOut ? 'text-charcoal/40' : 'text-charcoal'}`}>₹{product.price.toLocaleString('en-IN')}</span>
          {product.originalPrice && (
            <span className="font-sans text-sm text-charcoal/50 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
          )}
        </div>
      </div>
    </div>
  );
}
