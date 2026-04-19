"use client";
import { createContext, useContext, useState, ReactNode, useMemo } from 'react';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Coupon {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  cartTotal: number;
  cartCount: number;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => Promise<{ success: boolean; error?: string }>;
  removeCoupon: () => void;
  discountAmount: number;
  finalTotal: number;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  const addToCart = async (productId: string, quantity = 1) => {
    try {
      const existingItem = items.find(item => item.productId === productId);
      
      if (existingItem) {
        setItems(prev => prev.map(item => 
          item.productId === productId 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ));
      } else {
        const res = await fetch(`/api/products/${productId}`);
        const data = await res.json();
        
        if (data.success) {
          const product = data.data;
          const firstImage = product.media?.find((m: any) => m.type === 'image')?.url || product.image || "";
          
          setItems(prev => [...prev, {
            id: Math.random().toString(36).substr(2, 9),
            productId: product._id || product.id,
            name: product.name,
            price: product.price,
            image: firstImage,
            quantity
          }]);
        }
      }
      setIsCartOpen(true);
    } catch (error) {
      console.error('Failed to add item to cart:', error);
    }
  };

  const removeFromCart = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    setItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const applyCoupon = async (code: string) => {
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (data.success) {
        setAppliedCoupon(data.data);
        return { success: true };
      }
      return { success: false, error: data.error };
    } catch (error) {
      return { success: false, error: 'Validation failed' };
    }
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const cartTotal = useMemo(() => items.reduce((total, item) => total + item.price * item.quantity, 0), [items]);
  const cartCount = useMemo(() => items.reduce((count, item) => count + item.quantity, 0), [items]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.type === 'percentage') {
      return (cartTotal * appliedCoupon.value) / 100;
    }
    return Math.min(appliedCoupon.value, cartTotal);
  }, [appliedCoupon, cartTotal]);

  const finalTotal = cartTotal - discountAmount;

  const clearCart = () => setItems([]);

  return (
    <CartContext.Provider value={{
      items, addToCart, removeFromCart, updateQuantity,
      isCartOpen, setIsCartOpen, cartTotal, cartCount,
      appliedCoupon, applyCoupon, removeCoupon, discountAmount, finalTotal,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) throw new Error('useCart must be used within a CartProvider');
  return context;
}
