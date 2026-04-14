import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { Button } from "../ui/Button";

export function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeFromCart, cartTotal } = useCart();
  const [isCheckout, setIsCheckout] = useState(false);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-cream shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-charcoal/10">
              <h2 className="font-serif text-2xl text-charcoal">
                {isCheckout ? "Checkout" : "Your Cart"}
              </h2>
              <button 
                onClick={() => {
                  setIsCartOpen(false);
                  setTimeout(() => setIsCheckout(false), 400); // reset after close
                }}
                className="p-2 hover:bg-charcoal/5 rounded-full transition-colors"
              >
                <X className="h-5 w-5 text-charcoal" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {!isCheckout ? (
                items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-charcoal/60">
                    <ShoppingBag className="h-12 w-12 mb-4 opacity-50" />
                    <p className="font-sans text-lg">Your cart is empty</p>
                    <Button 
                      variant="outline" 
                      className="mt-6 border-charcoal text-charcoal"
                      onClick={() => setIsCartOpen(false)}
                    >
                      Continue Shopping
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="h-24 w-20 flex-shrink-0 bg-warm-white rounded-md overflow-hidden">
                          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <h3 className="font-serif text-lg text-charcoal">{item.name}</h3>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-charcoal/40 hover:text-charcoal transition-colors"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="flex justify-between items-end">
                            <div className="flex items-center border border-charcoal/20 rounded-sm">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-1 text-charcoal hover:bg-charcoal/5"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="font-sans text-sm w-8 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-1 text-charcoal hover:bg-charcoal/5"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-sans font-medium text-charcoal">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                <div className="flex flex-col gap-6">
                  <div className="bg-warm-white p-4 rounded-lg border border-charcoal/10">
                    <h3 className="font-sans text-sm uppercase tracking-widest font-semibold text-charcoal mb-4">Order Summary</h3>
                    <div className="flex flex-col gap-2 mb-4 border-b border-charcoal/10 pb-4">
                      {items.map(item => (
                        <div key={item.id} className="flex justify-between font-sans text-sm text-charcoal/80">
                          <span>{item.quantity}x {item.name}</span>
                          <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between font-sans font-medium text-charcoal">
                      <span>Total</span>
                      <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                    <h3 className="font-sans text-sm uppercase tracking-widest font-semibold text-charcoal mt-2">Shipping Details</h3>
                    <input type="text" placeholder="Full Name" className="w-full bg-transparent border border-charcoal/20 p-3 font-sans text-sm text-charcoal focus:outline-none focus:border-charcoal" />
                    <input type="email" placeholder="Email Address" className="w-full bg-transparent border border-charcoal/20 p-3 font-sans text-sm text-charcoal focus:outline-none focus:border-charcoal" />
                    <input type="text" placeholder="Address" className="w-full bg-transparent border border-charcoal/20 p-3 font-sans text-sm text-charcoal focus:outline-none focus:border-charcoal" />
                    <div className="flex gap-4">
                      <input type="text" placeholder="City" className="w-full bg-transparent border border-charcoal/20 p-3 font-sans text-sm text-charcoal focus:outline-none focus:border-charcoal" />
                      <input type="text" placeholder="PIN Code" className="w-full bg-transparent border border-charcoal/20 p-3 font-sans text-sm text-charcoal focus:outline-none focus:border-charcoal" />
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-charcoal/10 bg-cream">
                {!isCheckout ? (
                  <>
                    <div className="flex justify-between items-center mb-6">
                      <span className="font-sans text-charcoal/60 uppercase tracking-widest text-sm">Subtotal</span>
                      <span className="font-serif text-2xl text-charcoal">₹{cartTotal.toLocaleString('en-IN')}</span>
                    </div>
                    <p className="font-sans text-xs text-charcoal/50 mb-4 text-center">Shipping & taxes calculated at checkout</p>
                    <Button 
                      variant="luxury" 
                      className="w-full py-4"
                      onClick={() => setIsCheckout(true)}
                    >
                      Proceed to Checkout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      variant="luxury" 
                      className="w-full py-4 mb-3"
                      onClick={() => {
                        alert("Order placed successfully!");
                        setIsCartOpen(false);
                        setTimeout(() => setIsCheckout(false), 400);
                      }}
                    >
                      Place Order • ₹{cartTotal.toLocaleString('en-IN')}
                    </Button>
                    <button 
                      onClick={() => setIsCheckout(false)}
                      className="w-full font-sans text-sm text-charcoal/60 hover:text-charcoal transition-colors py-2"
                    >
                      Back to Cart
                    </button>
                  </>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
