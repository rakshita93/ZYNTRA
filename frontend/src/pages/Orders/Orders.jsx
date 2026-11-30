import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiPackage,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiTruck,
  FiArrowRight,
} from "react-icons/fi";
import { STORAGE_KEYS, ORDER_STATUS } from "../../utils/constants";
import { formatDate } from "../../utils/helpers";
import imageMap from "../../data/imageMap";
import "../../styles/pages/orders.css";

// Sample initial mock orders if none exist
const initialMockOrders = [
  {
    orderId: "ZYN-894120-1092",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: ORDER_STATUS.SHIPPED,
    estimatedDelivery: formatDate(Date.now() + 1 * 24 * 60 * 60 * 1000),
    paymentMethod: "UPI",
    pricing: {
      subtotal: 1898,
      discount: 200,
      shippingFee: 0,
      grandTotal: 1698,
    },
    shippingAddress: {
      fullName: "Customer",
      street: "42, MG Road, Indiranagar",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560038",
    },
    items: [
      {
        cartItemId: "item-1",
        productId: 1,
        name: "Floral Dress",
        brand: "Zyntra Luxe",
        price: 999,
        quantity: 1,
        size: "M",
        imageKey: "floral-dress",
      },
      {
        cartItemId: "item-2",
        productId: 3,
        name: "High Waist Jeans",
        brand: "Zyntra Basics",
        price: 899,
        quantity: 1,
        size: "30",
        imageKey: "high-waist-jeans",
      },
    ],
  },
];

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (stored) {
        setOrders(JSON.parse(stored));
      } else {
        // Seed default order so user sees the UI immediately
        setOrders(initialMockOrders);
        localStorage.setItem(
          STORAGE_KEYS.ORDERS,
          JSON.stringify(initialMockOrders)
        );
      }
    } catch {
      setOrders(initialMockOrders);
    }
  }, []);

  const handleCancelOrder = (orderId) => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      const updated = orders.map((o) =>
        o.orderId === orderId ? { ...o, status: ORDER_STATUS.CANCELLED } : o
      );
      setOrders(updated);
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case ORDER_STATUS.DELIVERED:
        return (
          <span className="status-badge delivered">
            <FiCheckCircle /> Delivered
          </span>
        );
      case ORDER_STATUS.SHIPPED:
        return (
          <span className="status-badge shipped">
            <FiTruck /> On The Way
          </span>
        );
      case ORDER_STATUS.CANCELLED:
        return (
          <span className="status-badge cancelled">
            <FiXCircle /> Cancelled
          </span>
        );
      default:
        return (
          <span className="status-badge processing">
            <FiClock /> Order Placed
          </span>
        );
    }
  };

  if (orders.length === 0) {
    return (
      <div className="orders-page empty-orders-wrapper">
        <div className="container">
          <div className="empty-orders-card">
            <div className="empty-orders-icon">
              <FiPackage />
            </div>
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders yet. Discover our latest collections!</p>
            <Link to="/products" className="primary-btn">
              Start Shopping <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <div className="orders-header">
          <h1>My Orders ({orders.length})</h1>
          <p>Track delivery status, review order history, and manage returns.</p>
        </div>

        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.orderId} className="order-card">
              {/* Card Header */}
              <div className="order-card-header">
                <div>
                  <span className="order-meta-label">ORDER ID</span>
                  <span className="order-id-val">{order.orderId}</span>
                </div>

                <div>
                  <span className="order-meta-label">PLACED ON</span>
                  <span className="order-date-val">
                    {formatDate(order.createdAt)}
                  </span>
                </div>

                <div>
                  <span className="order-meta-label">TOTAL AMOUNT</span>
                  <span className="order-total-val">
                    ₹{order.pricing?.grandTotal || order.grandTotal || 0}
                  </span>
                </div>

                <div className="order-status-col">
                  {getStatusBadge(order.status)}
                </div>
              </div>

              {/* Order Items */}
              <div className="order-items-container">
                {order.items?.map((item, idx) => {
                  const imageSrc =
                    imageMap[item.imageKey] || item.image || "/favicon.svg";

                  return (
                    <div key={idx} className="order-item-row">
                      <img
                        src={imageSrc}
                        alt={item.name}
                        className="order-item-thumb"
                      />
                      <div className="order-item-details">
                        <span className="order-item-brand">{item.brand}</span>
                        <h4>
                          <Link to={`/product/${item.productId}`}>
                            {item.name}
                          </Link>
                        </h4>
                        <p className="order-item-meta">
                          Qty: {item.quantity} • Size: {item.size || "M"}
                        </p>
                      </div>
                      <div className="order-item-price">
                        ₹{item.price * item.quantity}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Card Footer */}
              <div className="order-card-footer">
                <div className="delivery-est-text">
                  {order.status === ORDER_STATUS.CANCELLED ? (
                    <span style={{ color: "#D32F2F" }}>
                      This order has been cancelled.
                    </span>
                  ) : order.status === ORDER_STATUS.DELIVERED ? (
                    <span style={{ color: "#2E7D32" }}>
                      Delivered to {order.shippingAddress?.city || "your address"}.
                    </span>
                  ) : (
                    <span>
                      Estimated Delivery by:{" "}
                      <strong>{order.estimatedDelivery || "In 2-3 Days"}</strong>
                    </span>
                  )}
                </div>

                <div className="order-footer-actions">
                  {order.status !== ORDER_STATUS.CANCELLED &&
                    order.status !== ORDER_STATUS.DELIVERED && (
                      <button
                        onClick={() => handleCancelOrder(order.orderId)}
                        className="cancel-order-btn"
                      >
                        Cancel Order
                      </button>
                    )}
                  <Link to="/products" className="reorder-link">
                    Buy Again
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Orders;
