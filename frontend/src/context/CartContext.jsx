import { createContext, useContext, useState, useEffect } from "react";
import { STORAGE_KEYS } from "../utils/constants";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEYS.CART);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage("");
    }, 2800);
  };

  const addToCart = (product, quantity = 1, size = "M", color = "Default") => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.productId === product.id && item.size === size && item.color === color
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      const newItem = {
        cartItemId: `${product.id}-${size}-${color}-${Date.now()}`,
        productId: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        originalPrice: product.originalPrice,
        imageKey: product.imageKey,
        quantity: quantity,
        size: size,
        color: color,
        category: product.category,
      };

      return [...prevItems, newItem];
    });

    showToast(`Added "${product.name}" to your shopping bag!`);
  };

  const removeFromCart = (cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    showToast("Item removed from your shopping bag.");
  };

  const updateQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
    localStorage.removeItem(STORAGE_KEYS.CART);
  };

  const applyCoupon = (code) => {
    const cleanCode = (code || "").trim().toUpperCase();
    if (cleanCode === "ZYNTRA10") {
      setAppliedCoupon({ code: "ZYNTRA10", discountPercentage: 10 });
      showToast("Coupon ZYNTRA10 applied! 10% discount added.");
      return { success: true, message: "10% discount applied!" };
    } else if (cleanCode === "WELCOME20") {
      setAppliedCoupon({ code: "WELCOME20", discountPercentage: 20 });
      showToast("Coupon WELCOME20 applied! 20% discount added.");
      return { success: true, message: "20% discount applied!" };
    } else {
      return { success: false, message: "Invalid promo code. Try ZYNTRA10 or WELCOME20" };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast("Coupon removed.");
  };

  // Calculations
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const originalTotal = cartItems.reduce(
    (acc, item) => acc + (item.originalPrice || item.price) * item.quantity,
    0
  );

  const catalogDiscount = originalTotal > subtotal ? originalTotal - subtotal : 0;

  const couponDiscount = appliedCoupon
    ? Math.round((subtotal * appliedCoupon.discountPercentage) / 100)
    : 0;

  const totalDiscount = catalogDiscount + couponDiscount;

  // Free delivery above ₹500
  const shippingFee = subtotal > 500 || subtotal === 0 ? 0 : 50;

  const finalTotal = Math.max(0, subtotal - couponDiscount + shippingFee);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItems,
        subtotal,
        originalTotal,
        catalogDiscount,
        couponDiscount,
        totalDiscount,
        shippingFee,
        finalTotal,
        appliedCoupon,
        toastMessage,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);
export default CartContext;
