import React from "react";
import MainLayout from "./layouts/MainLayout";
import AppRouter from "./routes/AppRouter";
import { AuthProvider } from "./context/AuthContext";
import { WishlistProvider } from "./context/WishlistContext";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          <MainLayout>
            <AppRouter />
          </MainLayout>
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}

export default App;
