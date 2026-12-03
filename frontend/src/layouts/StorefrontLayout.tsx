import React from "react";
import { Outlet } from "react-router-dom";
import { CartProvider } from "../context/CartContext";
import { AnnouncementBar } from "../components/AnnouncementBar";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { CartDrawer } from "../components/CartDrawer";
import { SearchModal } from "../components/SearchModal";
import { CheckoutModal } from "../components/CheckoutModal";
import { LogoIntroOverlay } from "../components/LogoIntroOverlay";

export const StorefrontLayout: React.FC = () => {
  return (
    <CartProvider>
      <LogoIntroOverlay />
      <div className="min-h-screen w-full overflow-x-clip flex flex-col justify-between bg-[#fbfbfb]">
        <div>
          <AnnouncementBar />
          <Navbar />
          <main>
            <Outlet />
          </main>
        </div>
        <Footer />

        {/* Overlays / Drawers */}
        <CartDrawer />
        <SearchModal />
        <CheckoutModal />
      </div>
    </CartProvider>
  );
};
