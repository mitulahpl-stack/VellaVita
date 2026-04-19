import { Instagram, Twitter, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-cream pt-20 pb-10 border-t border-sage/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <span className="font-serif text-4xl italic text-charcoal">ZYOVEL Perfumes</span>
            <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
              Luxury fine fragrances rooted in ancient perfumery and powered by modern olfaction.
            </p>
            <div className="flex gap-4 text-charcoal">
              <a href="#" className="hover:text-sage transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-sage transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-sage transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-sage transition-colors"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Shop */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-xs uppercase tracking-widest text-charcoal font-semibold mb-2">Shop</h4>
            <a href="#" className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors">All Products</a>
            <a href="#" className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors">Best Sellers</a>
            <a href="#" className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors">Fragrance Sets</a>
            <a href="#" className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors">Gift Cards</a>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-xs uppercase tracking-widest text-charcoal font-semibold mb-2">Company</h4>
            <a href="#" className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors">Our Story</a>
            <a href="#" className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors">Olfactory Notes</a>
            <a href="#" className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors">Sustainability</a>
            <a href="#" className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors">Careers</a>
          </div>

          {/* Connect */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-xs uppercase tracking-widest text-charcoal font-semibold mb-2">Connect</h4>
            <a href="#" className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors">Contact Us</a>
            <a href="#" className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors">FAQ</a>
            <a href="#" className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors">Shipping & Returns</a>
            <a href="#" className="font-sans text-sm text-charcoal/70 hover:text-charcoal transition-colors">Track Order</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-charcoal/10 gap-4">
          <p className="font-sans text-xs text-charcoal/60">
            &copy; {new Date().getFullYear()} ZYOVEL Perfumes Fragrances. All rights reserved.
          </p>
          <div className="flex items-center gap-2 font-sans text-xs text-charcoal/60">
            Made with Love in India <span className="text-sage">✨</span>
          </div>
          <div className="flex gap-3 opacity-60 grayscale">
            {/* Payment Icons Placeholder */}
            <div className="h-6 w-10 bg-charcoal/20 rounded"></div>
            <div className="h-6 w-10 bg-charcoal/20 rounded"></div>
            <div className="h-6 w-10 bg-charcoal/20 rounded"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
