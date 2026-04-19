"use client";
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ShoppingBag, Sparkles, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Button } from './Button';

interface OrderSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderNumber: string;
}

export function OrderSuccessModal({ isOpen, onClose, orderNumber }: OrderSuccessModalProps) {
  useEffect(() => {
    if (isOpen) {
      // Fire confetti immediately
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        zIndex: 9999
      });

      // Continuous fire infinitely until closed
      const defaults = { startVelocity: 30, spread: 360, ticks: 100, zIndex: 9999 };
      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        confetti({ ...defaults, particleCount: 30, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount: 30, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 500);

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/60 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden text-center p-12"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-sage shadow-[0_0_20px_rgba(110,131,108,0.4)]" />
            
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-charcoal/20 hover:text-charcoal hover:bg-charcoal/5 rounded-full transition-all"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 12, delay: 0.2 }}
              className="h-24 w-24 bg-sage/10 rounded-full flex items-center justify-center mx-auto mb-8 text-sage relative"
            >
              <CheckCircle2 className="h-12 w-12" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-dashed border-sage/20 rounded-full"
              />
              <Sparkles className="absolute -top-2 -right-2 h-6 w-6 text-gold animate-bounce" />
            </motion.div>

            <h2 className="font-serif text-3xl text-charcoal mb-4 italic">Order placed successfully</h2>
            <p className="font-sans text-charcoal/60 leading-relaxed mb-8">
              Your olfactory acquisition is being prepared in our private vault. 
              The scent journey has officially begun.
            </p>

            <div className="bg-cream p-4 rounded-xl border border-charcoal/5 mb-10">
              <span className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40 block mb-1">Acquisition ID</span>
              <span className="font-sans font-bold text-charcoal tracking-wider">{orderNumber}</span>
            </div>

            <div className="flex flex-col gap-4">
              <Button 
                variant="luxury" 
                className="w-full py-4 text-xs tracking-widest uppercase font-bold"
                onClick={onClose}
              >
                Return to ZYOVEL Perfumes
              </Button>
              <p className="text-[10px] text-charcoal/30 uppercase tracking-[0.2em] font-bold">
                A confirmation ledger has been sent to your email
              </p>
            </div>

            {/* Decorative background sparks */}
            <div className="absolute -bottom-12 -left-12 h-40 w-40 bg-sage/5 rounded-full blur-3xl" />
            <div className="absolute -top-12 -right-12 h-40 w-40 bg-gold/5 rounded-full blur-3xl" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
