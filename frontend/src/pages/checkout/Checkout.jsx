import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiCheckCircle,
  FiTruck,
  FiCreditCard,
  FiMapPin,
  FiShield,
  FiShoppingBag,
  FiArrowRight,
} from "react-icons/fi";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { generateOrderId, formatDate } from "../../utils/helpers";
import { STORAGE_KEYS, ORDER_STATUS } from "../../utils/constants";
import imageMap from "../../data/imageMap";
import "../../styles/pages/checkout.css";

function Checkout() {
  const { cartItems, totalItems, subtotal, shippingFee, finalTotal, totalDiscount, clearCart } =
    useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Form State
  const [address, setAddress] = useState({
    fullName: user?.name || "Aarav Sharma",
    phone: user?.phone || "+91 98765 43210",
    street: user?.addresses?.[0]?.street || "42, MG Road, Indiranagar",
    city: user?.addresses?.[0]?.city || "Bengaluru",
    state: user?.addresses?.[0]?.state || "Karnataka",
    pincode: user?.addresses?.[0]?.pincode || "560038",
  });

  const [deliveryOption, setDeliveryOption] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(null);

  // Delivery charge adjustment
  const expressFee = deliveryOption === "express" ? 99 : 0;
  const grandTotal = finalTotal + expressFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    const newOrderId = generateOrderId();
    const orderData = {
      orderId: newOrderId,
      createdAt: new Date().toISOString(),
      items: cartItems,
      shippingAddress: address,
      deliveryOption,
      paymentMethod,
      pricing: {
        subtotal,
        discount: totalDiscount,
        shippingFee: shippingFee + expressFee,
        grandTotal,
      },
      status: ORDER_STATUS.PLACED,
      estimatedDelivery: formatDate(Date.now() + 3 * 24 * 60 * 60 * 1000),
      userId: user?.id || "guest",
    };

    // Try posting to backend API if available
    try {
      await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });
    } catch {
      // Fallback
    }

    // Persist to localStorage orders list
    try {
      const existingOrders = JSON.parse(
        localStorage.getItem(STORAGE_KEYS.ORDERS) || "[]"
      );
      localStorage.setItem(
        STORAGE_KEYS.ORDERS,
        JSON.stringify([orderData, ...existingOrders])
      );
    } catch {
      // ignore
    }

    // Simulate payment processing delay
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      setOrderCompleted(orderData);
    }, 1500);
  };

  if (orderCompleted) {
    return (
      <div className="checkout-page order-success-screen">
        <div className="container">
          <div className="success-card">
            <div className="success-icon-wrapper">
              <FiCheckCircle />
            </div>
            <h2>Order Placed Successfully!</h2>
            <p className="order-id-label">
              Order ID: <strong>{orderCompleted.orderId}</strong>
            </p>
            <p className="success-message">
              Thank you for shopping with ZYNTRA! A confirmation email and tracking link
              have been sent. Estimated delivery by{" "}
              <strong>{orderCompleted.estimatedDelivery}</strong>.
            </p>

            <div className="success-actions">
              <Link to="/orders" className="primary-btn">
                Track My Order <FiArrowRight />
              </Link>
              <Link to="/products" className="secondary-btn">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container" style={{ textAlign: "center", padding: "80px 20px" }}>
          <h2>Your bag is empty</h2>
          <p style={{ margin: "16px 0 24px", color: "#666" }}>
            Add items to your bag before proceeding to checkout.
          </p>
          <Link to="/products" className="primary-btn">
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <h1>Secure Checkout</h1>
          <p>
            <FiShield color="#0F4C5C" /> 256-bit SSL Encrypted & Protected
          </p>
        </div>

        <form onSubmit={handlePlaceOrder} className="checkout-grid">
          {/* Left Column: Details */}
          <div className="checkout-form-column">
            {/* 1. Delivery Address */}
            <div className="checkout-section-card">
              <div className="section-card-title">
                <FiMapPin /> 1. Shipping Address
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={address.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={address.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Street Address / Flat / Building *</label>
                <input
                  type="text"
                  name="street"
                  required
                  value={address.street}
                  onChange={handleInputChange}
                  placeholder="e.g. 42, Residency Road, Palm Meadows"
                />
              </div>

              <div className="form-row-3">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={address.city}
                    onChange={handleInputChange}
                    placeholder="City"
                  />
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={address.state}
                    onChange={handleInputChange}
                    placeholder="State"
                  />
                </div>
                <div className="form-group">
                  <label>Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    value={address.pincode}
                    onChange={handleInputChange}
                    placeholder="560001"
                  />
                </div>
              </div>
            </div>

            {/* 2. Delivery Options */}
            <div className="checkout-section-card">
              <div className="section-card-title">
                <FiTruck /> 2. Delivery Speed
              </div>

              <div className="delivery-options-group">
                <label
                  className={`delivery-option-box ${
                    deliveryOption === "standard" ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryOption === "standard"}
                    onChange={() => setDeliveryOption("standard")}
                  />
                  <div>
                    <strong>Standard Delivery (2-4 Days)</strong>
                    <p>Free on all orders above ₹500</p>
                  </div>
                  <span className="delivery-price-tag">
                    {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                  </span>
                </label>

                <label
                  className={`delivery-option-box ${
                    deliveryOption === "express" ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryOption === "express"}
                    onChange={() => setDeliveryOption("express")}
                  />
                  <div>
                    <strong>Express Next-Day Air Shipping</strong>
                    <p>Guaranteed fast delivery within 24 hours</p>
                  </div>
                  <span className="delivery-price-tag">₹99</span>
                </label>
              </div>
            </div>

            {/* 3. Payment Method */}
            <div className="checkout-section-card">
              <div className="section-card-title">
                <FiCreditCard /> 3. Payment Method
              </div>

              <div className="payment-methods-list">
                <label
                  className={`payment-method-box ${
                    paymentMethod === "cod" ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />
                  <div>
                    <strong>Cash on Delivery (COD)</strong>
                    <p>Pay cash or UPI scan upon receiving package at doorstep</p>
                  </div>
                </label>

                <label
                  className={`payment-method-box ${
                    paymentMethod === "upi" ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "upi"}
                    onChange={() => setPaymentMethod("upi")}
                  />
                  <div>
                    <strong>UPI (Google Pay, PhonePe, Paytm, BHIM)</strong>
                    <p>Instant zero-fee payment via mobile UPI apps</p>
                  </div>
                </label>

                <label
                  className={`payment-method-box ${
                    paymentMethod === "card" ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />
                  <div>
                    <strong>Credit / Debit Card (Razorpay Test Gateway)</strong>
                    <p>Visa, MasterCard, RuPay, Maestro credit and debit cards</p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column: Order Review */}
          <div className="checkout-summary-column">
            <div className="checkout-summary-card">
              <h3>Order Review ({totalItems} items)</h3>

              <div className="summary-items-list">
                {cartItems.map((item) => (
                  <div key={item.cartItemId} className="summary-item-preview">
                    <img
                      src={imageMap[item.imageKey] || "/favicon.svg"}
                      alt={item.name}
                    />
                    <div className="summary-item-info">
                      <span className="summary-item-title">{item.name}</span>
                      <small>
                        Qty: {item.quantity} • Size: {item.size || "M"}
                      </small>
                    </div>
                    <span className="summary-item-cost">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              {totalDiscount > 0 && (
                <div className="summary-row discount-row">
                  <span>Total Discount</span>
                  <span>-₹{totalDiscount}</span>
                </div>
              )}

              <div className="summary-row">
                <span>Delivery</span>
                <span>
                  {shippingFee + expressFee === 0 ? (
                    <strong style={{ color: "#2E7D32" }}>FREE</strong>
                  ) : (
                    `₹${shippingFee + expressFee}`
                  )}
                </span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row total-row">
                <strong>Grand Total</strong>
                <strong className="grand-price">₹{grandTotal}</strong>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="place-order-btn"
              >
                {isProcessing ? "Processing Secure Order..." : `Place Order • ₹${grandTotal}`}
              </button>

              <div className="guarantee-note">
                <FiShield /> 7-Day Easy Returns & Exchange Guarantee
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
