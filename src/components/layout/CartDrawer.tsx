"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useCart } from "@/src/context/CartContext";
import { Button } from "@/src/components/ui/Button";
import { OrderSuccessModal } from "@/src/components/ui/OrderSuccessModal";

export function CartDrawer() {
  const { 
    isCartOpen, setIsCartOpen, items, updateQuantity, removeFromCart, 
    cartTotal, appliedCoupon, applyCoupon, removeCoupon, discountAmount, finalTotal, clearCart
  } = useCart();
  
  const [isCheckout, setIsCheckout] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);

  // Order state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    pincode: ""
  });

  const handleApplyCoupon = async () => {
    if (!couponCode) return;
    setCouponLoading(true);
    setCouponError(null);
    const result = await applyCoupon(couponCode);
    if (!result.success) {
      setCouponError(result.error || "Invalid coupon");
    } else {
      setCouponCode("");
    }
    setCouponLoading(false);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerInfo.name || !customerInfo.email || !customerInfo.address) {
      alert("Please fill in all shipping details");
      return;
    }

    setIsSubmitting(true);
    try {
      const orderPayload = {
        customer: customerInfo,
        items: items.map(item => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        subtotal: cartTotal,
        discount: discountAmount,
        total: finalTotal,
        couponCode: appliedCoupon?.code
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();
      if (data.success) {
        setOrderNumber(data.data.orderNumber);
        setIsSuccess(true);
        // Clear cart
        clearCart();
        removeCoupon();
        setIsCartOpen(false); // Close the drawer and show the modal
      } else {
        alert(data.error || "Failed to place order");
      }
    } catch (error) {
      console.error('Order submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isSubmitting && setIsCartOpen(false)}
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
                    if (isSubmitting) return;
                    setIsCartOpen(false);
                    setTimeout(() => setIsCheckout(false), 400); 
                  }}
                  className="p-2 hover:bg-charcoal/5 rounded-full transition-colors"
                  disabled={isSubmitting}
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
                      <h3 className="font-sans text-[10px] uppercase tracking-widest font-bold text-charcoal/40 mb-4">Order Summary</h3>
                      <div className="flex flex-col gap-2 mb-4 border-b border-charcoal/10 pb-4">
                        {items.map(item => (
                          <div key={item.id} className="flex justify-between font-sans text-xs text-charcoal/80">
                            <span>{item.quantity}x {item.name}</span>
                            <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                          </div>
                        ))}
                      </div>
                      {appliedCoupon && (
                        <div className="flex justify-between font-sans text-xs text-sage font-medium mb-2">
                          <span className="flex items-center gap-1 uppercase tracking-widest">Discount ({appliedCoupon.code})</span>
                          <span>- ₹{discountAmount.toLocaleString('en-IN')}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-sans font-bold text-charcoal uppercase tracking-widest text-sm">
                        <span>Total</span>
                        <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <form className="flex flex-col gap-4" id="checkout-form" onSubmit={handlePlaceOrder}>
                      <h3 className="font-sans text-[10px] uppercase tracking-widest font-bold text-charcoal/40 mt-2">Shipping Concierge</h3>
                      <input required type="text" placeholder="Full Name" value={customerInfo.name} onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})} className="w-full bg-transparent border-b border-charcoal/10 p-3 font-sans text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors" />
                      <input required type="email" placeholder="Email Address" value={customerInfo.email} onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})} className="w-full bg-transparent border-b border-charcoal/10 p-3 font-sans text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors" />
                      <input required type="text" placeholder="Address" value={customerInfo.address} onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})} className="w-full bg-transparent border-b border-charcoal/10 p-3 font-sans text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors" />
                      <div className="flex gap-4">
                        <input required type="text" placeholder="City" value={customerInfo.city} onChange={(e) => setCustomerInfo({...customerInfo, city: e.target.value})} className="w-full bg-transparent border-b border-charcoal/10 p-3 font-sans text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors" />
                        <input required type="text" placeholder="PIN Code" value={customerInfo.pincode} onChange={(e) => setCustomerInfo({...customerInfo, pincode: e.target.value})} className="w-full bg-transparent border-b border-charcoal/10 p-3 font-sans text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors" />
                      </div>
                    </form>
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="p-6 border-t border-charcoal/10 bg-cream">
                  {/* Coupon Section */}
                  {!isCheckout && (
                    <div className="mb-6">
                      {appliedCoupon ? (
                        <div className="flex items-center justify-between p-3 bg-sage/10 rounded-lg border border-sage/20">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-sage" />
                            <span className="text-xs font-sans font-bold text-sage uppercase tracking-widest">
                              {appliedCoupon.code} Applied
                            </span>
                          </div>
                          <button onClick={removeCoupon} className="text-[10px] uppercase font-bold text-charcoal/40 hover:text-terracotta">
                            Remove
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              placeholder="Coupon Code" 
                              value={couponCode}
                              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                              className="flex-1 bg-white border border-charcoal/10 rounded-lg px-4 py-2 text-sm font-sans focus:ring-1 focus:ring-sage focus:outline-none uppercase tracking-widest"
                            />
                            <button 
                              onClick={handleApplyCoupon}
                              disabled={!couponCode || couponLoading}
                              className="px-4 py-2 bg-charcoal text-white rounded-lg text-[10px] font-sans font-bold uppercase tracking-widest hover:bg-black disabled:opacity-30 transition-all flex items-center gap-2"
                            >
                              {couponLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : "Apply"}
                            </button>
                          </div>
                          {couponError && (
                            <div className="flex items-center gap-1.5 px-2">
                              <AlertCircle className="h-3 w-3 text-terracotta" />
                              <span className="text-[10px] text-terracotta font-medium font-sans">{couponError}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="space-y-2 mb-6">
                    {isCheckout && appliedCoupon && (
                       <div className="flex justify-between items-center text-sage uppercase tracking-widest text-[10px] font-bold">
                          <span>Discount</span>
                          <span>- ₹{discountAmount.toLocaleString('en-IN')}</span>
                        </div>
                    )}
                    <div className="flex justify-between items-center">
                      <span className="font-sans text-charcoal/60 uppercase tracking-widest text-sm font-bold">
                        {isCheckout ? "Net Total" : "Subtotal"}
                      </span>
                      <span className="font-serif text-2xl text-charcoal">₹{finalTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {!isCheckout ? (
                    <Button 
                      variant="luxury" 
                      className="w-full py-4"
                      onClick={() => setIsCheckout(true)}
                    >
                      Proceed to Checkout
                    </Button>
                  ) : (
                    <div className="space-y-3">
                      <Button 
                        type="submit"
                        form="checkout-form"
                        variant="luxury" 
                        className="w-full py-4"
                        disabled={isSubmitting}
                        onClick={handlePlaceOrder}
                      >
                        {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : `Place Order • ₹${finalTotal.toLocaleString('en-IN')}`}
                      </Button>
                      <button 
                        onClick={() => setIsCheckout(false)}
                        disabled={isSubmitting}
                        className="w-full font-sans text-[10px] uppercase tracking-widest font-bold text-charcoal/40 hover:text-charcoal transition-colors py-2"
                      >
                        Return to Cart
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <OrderSuccessModal 
        isOpen={isSuccess} 
        onClose={() => {
          setIsSuccess(false);
          setIsCheckout(false);
          setCustomerInfo({ name: "", email: "", address: "", city: "", pincode: "" });
        }} 
        orderNumber={orderNumber}
      />
    </>
  );
}
