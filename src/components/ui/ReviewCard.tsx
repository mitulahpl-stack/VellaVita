import { Star } from "lucide-react";

interface ReviewCardProps {
  review: {
    id: string;
    name: string;
    location: string;
    rating: number;
    quote: string;
    product: string;
    avatar?: string;
  };
  featured?: boolean;
}

export function ReviewCard({ review, featured = false }: ReviewCardProps) {
  return (
    <div className={`flex flex-col gap-4 rounded-2xl bg-warm-white p-8 md:p-12 shadow-sm ${featured ? 'md:col-span-2 md:row-span-2' : ''}`}>
      <div className="flex text-gold">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-current' : ''}`} />
        ))}
      </div>
      
      <p className={`font-serif text-charcoal ${featured ? 'text-2xl italic' : 'text-lg'}`}>
        "{review.quote}"
      </p>
      
      <div className="mt-auto flex items-center gap-3 pt-4">
        {review.avatar ? (
          <img src={review.avatar} alt={review.name} className="h-10 w-10 rounded-full object-cover" />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage/20 text-sage font-serif text-lg">
            {review.name.charAt(0)}
          </div>
        )}
        
        <div className="flex flex-col">
          <span className="font-sans text-sm font-medium text-charcoal">{review.name}</span>
          <span className="font-sans text-xs text-charcoal/60">{review.location}</span>
        </div>
      </div>
      
      <div className="mt-2 text-xs uppercase tracking-widest text-sage">
        {review.product}
      </div>
    </div>
  );
}
