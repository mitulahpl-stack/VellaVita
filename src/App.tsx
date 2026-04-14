/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnnouncementBar } from "./components/layout/AnnouncementBar";
import { Navbar } from "./components/layout/Navbar";
import { CustomCursor } from "./components/layout/CustomCursor";
import { Footer } from "./components/layout/Footer";
import { HomePage } from "./pages/HomePage";
import { CollectionsPage } from "./pages/CollectionsPage";
import { ProductDetailsPage } from "./pages/ProductDetailsPage";
import { NotesPage } from "./pages/NotesPage";
import { GiftingPage } from "./pages/GiftingPage";
import { AboutPage } from "./pages/AboutPage";
import { JournalPage } from "./pages/JournalPage";
import { CartProvider } from "./context/CartContext";
import { CartDrawer } from "./components/layout/CartDrawer";

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="relative min-h-screen">
          <div className="grain-overlay" />
          <CustomCursor />
          <CartDrawer />
          
          <AnnouncementBar />
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/product/:id" element={<ProductDetailsPage />} />
            <Route path="/notes" element={<NotesPage />} />
            <Route path="/gifting" element={<GiftingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/journal" element={<JournalPage />} />
          </Routes>
        </main>

        <Footer />
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}
