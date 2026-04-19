import { AnnouncementBar } from "@/src/components/layout/AnnouncementBar";
import { Navbar } from "@/src/components/layout/Navbar";
import { CustomCursor } from "@/src/components/layout/CustomCursor";
import { Footer } from "@/src/components/layout/Footer";
import { CartProvider } from "@/src/context/CartContext";
import { CartDrawer } from "@/src/components/layout/CartDrawer";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <div className="relative min-h-screen">
        <div className="grain-overlay" />
        <CustomCursor />
        <CartDrawer />
        
        <AnnouncementBar />
        <Navbar />
        
        <main>
          {children}
        </main>

        <Footer />
      </div>
    </CartProvider>
  );
}
