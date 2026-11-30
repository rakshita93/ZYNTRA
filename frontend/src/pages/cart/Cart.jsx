import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiTrash2,
  FiShoppingBag,
  FiArrowRight,
  FiShield,
  FiTruck,
  FiTag,
  FiCheck,
} from "react-icons/fi";
import { useCart } from "../../context/CartContext";
import imageMap from "../../data/imageMap";
import "../../styles/pages/cart.css";

function Cart() {
  const {
    cartItems,
    totalItems,
    subtotal,
    originalTotal,
    totalDiscount,
    shippingFee,
    finalTotal,
    appliedCoupon,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");
  const navigate = useNavigate();

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError("");
    const res = applyCoupon(couponInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponInput("");
    }
  };

  const freeDeliveryThreshold = 500;
  const amountNeededForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);

  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty-cart-wrapper">
        <div className="container">
          <div className="empty-cart-card">
            <div className="empty-cart-icon">
              <FiShoppingBag />
            </div>
            <h2>Your Shopping Bag is Empty</h2>
            <p>
              Looks like you haven't added anything to your cart yet. Explore our
              latest trends and curated deals to find your favorites!
            </p>
            <Link to="/products" className="primary-btn">
              Explore Products →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-page-header">
          <h1>Shopping Bag ({totalItems} items)</h1>
          <button onClick={clearCart} className="clear-cart-link">
            Clear Bag
          </button>
        </div>

        {/* Free delivery tracker */}
        <div className="delivery-threshold-box">
          <FiTruck className="threshold-icon" />
          {amountNeededForFreeDelivery > 0 ? (
            <p>
              Add <strong>₹{amountNeededForFreeDelivery}</strong> more to qualify for{" "}
              <strong>FREE Shipping</strong>!
            </p>
          ) : (
            <p className="free-shipping-unlocked">
              🎉 Congratulations! You have unlocked <strong>FREE Shipping</strong>!
            </p>
          )}
        </div>

        <div className="cart-layout-grid">
          {/* Left: Cart Items List */}
          <div className="cart-items-column">
            {cartItems.map((item) => {
              const imageSrc =
                imageMap[item.imageKey] || item.image || "/favicon.svg";

              return (
                <div key={item.cartItemId} className="cart-item-card">
                  <div className="cart-item-image-box">
                    <img src={imageSrc} alt={item.name} />
                  </div>

                  <div className="cart-item-details">
                    <div className="cart-item-header">
                      <div>
                        <span className="cart-item-brand">{item.brand}</span>
                        <h3 className="cart-item-name">
                          <Link to={`/product/${item.productId}`}>
                            {item.name}
                          </Link>
                        </h3>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="item-remove-btn"
                        aria-label="Remove item"
                        title="Remove item"
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                    <div className="cart-item-variants">
                      <span className="variant-pill">Size: {item.size || "M"}</span>
                      {item.color && item.color !== "Default" && (
                        <span className="variant-pill">Color: {item.color}</span>
                      )}
                    </div>

                    <div className="cart-item-footer">
                      <div className="cart-qty-controls">
                        <button
                          onClick={() =>
                            updateQuantity(item.cartItemId, item.quantity - 1)
                          }
                          className="qty-btn"
                        >
                          -
                        </button>
                        <span className="qty-val">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(item.cartItemId, item.quantity + 1)
                          }
                          className="qty-btn"
                        >
                          +
                        </button>
                      </div>

                      <div className="cart-item-pricing">
                        <span className="cart-item-price">
                          ₹{item.price * item.quantity}
                        </span>
                        {item.originalPrice > item.price && (
                          <span className="cart-item-old-price">
                            ₹{item.originalPrice * item.quantity}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Order Summary Sidebar */}
          <div className="cart-summary-column">
            {/* Promo Code Card */}
            <div className="summary-card coupon-card">
              <h4>
                <FiTag /> Have a Promo Code?
              </h4>

              {appliedCoupon ? (
                <div className="applied-coupon-box">
                  <div>
                    <span className="coupon-code-badge">
                      <FiCheck /> {appliedCoupon.code}
                    </span>
                    <small>{appliedCoupon.discountPercentage}% Discount applied</small>
                  </div>
                  <button onClick={removeCoupon} className="remove-coupon-btn">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="coupon-form">
                  <input
                    type="text"
                    placeholder="e.g. ZYNTRA10 or WELCOME20"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                  />
                  <button type="submit">Apply</button>
                </form>
              )}

              {couponError && <p className="coupon-error">{couponError}</p>}
            </div>

            {/* Price Breakdown */}
            <div className="summary-card order-breakdown-card">
              <h3>Order Summary</h3>

              <div className="breakdown-row">
                <span>Subtotal ({totalItems} items)</span>
                <span>₹{subtotal}</span>
              </div>

              {originalTotal > subtotal && (
                <div className="breakdown-row discount-row">
                  <span>Product Savings</span>
                  <span>-₹{originalTotal - subtotal}</span>
                </div>
              )}

              {appliedCoupon && (
                <div className="breakdown-row discount-row">
                  <span>Coupon ({appliedCoupon.code})</span>
                  <span>
                    -₹{Math.round((subtotal * appliedCoupon.discountPercentage) / 100)}
                  </span>
                </div>
              )}

              <div className="breakdown-row">
                <span>Delivery Charges</span>
                <span>
                  {shippingFee === 0 ? (
                    <strong style={{ color: "#2E7D32" }}>FREE</strong>
                  ) : (
                    `₹${shippingFee}`
                  )}
                </span>
              </div>

              <div className="breakdown-divider"></div>

              <div className="breakdown-row total-row">
                <strong>Total Amount</strong>
                <strong>₹{finalTotal}</strong>
              </div>

              <p className="inclusive-note">Inclusive of all applicable taxes</p>

              <button
                className="checkout-btn"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout <FiArrowRight />
              </button>

              <div className="security-badges">
                <FiShield /> 100% Safe and Secure Checkout Guaranteed
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
