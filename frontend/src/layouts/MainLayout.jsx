import React from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useCart } from "../context/CartContext";
import { FiCheckCircle } from "react-icons/fi";

function MainLayout({ children }) {
  const { toastMessage } = useCart();

  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">{children}</main>

      <Footer />

      {toastMessage && (
        <div className="global-toast">
          <FiCheckCircle size={18} />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default MainLayout;
