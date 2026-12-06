import React from "react";
import { Outlet } from "react-router-dom";
import { CartProvider } from "../context/CartContext";
import { AnnouncementBar } from "../components/AnnouncementBar";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { CartDrawer } from "../components/CartDrawer";
import { SearchModal } from "../components/SearchModal";
import { CheckoutModal } from "../components/CheckoutModal";

export const StorefrontLayout: React.FC = () => {
  return (
    <CartProvider>
      <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#fbfbfb]">
        <AnnouncementBar />
        <Navbar />
        <main className="flex-1 w-full">
          <Outlet />
        </main>
        <Footer />

        {/* Overlays / Drawers */}
        <CartDrawer />
        <SearchModal />
        <CheckoutModal />
      </div>
    </CartProvider>
  );
};
