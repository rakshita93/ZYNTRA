import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiBox,
  FiShoppingBag,
  FiDollarSign,
  FiUsers,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiCheck,
  FiX,
  FiLayers,
} from "react-icons/fi";
import initialProductsData from "../../data/products";
import imageMap from "../../data/imageMap";
import { STORAGE_KEYS, ORDER_STATUS } from "../../utils/constants";
import "../../styles/pages/admin.css";

function Admin() {
  const [activeTab, setActiveTab] = useState("products");

  // Products state (loads from localStorage or initial products)
  const [products, setProducts] = useState(() => {
    try {
      const stored = localStorage.getItem("zyntra_admin_products");
      return stored ? JSON.parse(stored) : initialProductsData;
    } catch {
      return initialProductsData;
    }
  });

  // Orders state
  const [orders, setOrders] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Product Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    brand: "Zyntra Select",
    category: "Women",
    price: 999,
    originalPrice: 1499,
    rating: 4.8,
    reviews: 24,
    discount: 33,
    imageKey: "floral-dress",
    featured: false,
    newArrival: true,
  });

  useEffect(() => {
    try {
      localStorage.setItem("zyntra_admin_products", JSON.stringify(products));
    } catch {
      // ignore
    }
  }, [products]);

  // KPIs
  const totalRevenue = orders.reduce(
    (acc, o) => acc + (o.pricing?.grandTotal || o.grandTotal || 0),
    0
  );
  const totalOrdersCount = orders.length;
  const totalProductsCount = products.length;

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      brand: "Zyntra Luxe",
      category: "Women",
      price: 999,
      originalPrice: 1499,
      rating: 4.8,
      reviews: 12,
      discount: 30,
      imageKey: "floral-dress",
      featured: true,
      newArrival: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (p) => {
    setEditingProduct(p);
    setFormData({ ...p });
    setIsModalOpen(true);
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) => (p.id === editingProduct.id ? { ...p, ...formData } : p))
      );
    } else {
      const newProduct = {
        ...formData,
        id: Date.now(),
        price: Number(formData.price),
        originalPrice: Number(formData.originalPrice),
      };
      setProducts([newProduct, ...products]);
    }
    setIsModalOpen(false);
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    const updated = orders.map((o) =>
      o.orderId === orderId ? { ...o, status: newStatus } : o
    );
    setOrders(updated);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
  };

  return (
    <div className="admin-page">
      <div className="container">
        {/* Admin Header */}
        <div className="admin-header">
          <div>
            <h1>Store Administration Dashboard</h1>
            <p>Manage product catalog, inventory, categories, and customer orders.</p>
          </div>
          <button className="add-product-btn" onClick={handleOpenAddModal}>
            <FiPlus /> Add New Product
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="admin-kpi-grid">
          <div className="kpi-card">
            <div className="kpi-icon-box sales">
              <FiDollarSign />
            </div>
            <div>
              <span className="kpi-title">Total Revenue</span>
              <h2 className="kpi-val">₹{totalRevenue.toLocaleString("en-IN")}</h2>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon-box orders">
              <FiShoppingBag />
            </div>
            <div>
              <span className="kpi-title">Customer Orders</span>
              <h2 className="kpi-val">{totalOrdersCount}</h2>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon-box products">
              <FiBox />
            </div>
            <div>
              <span className="kpi-title">Active Products</span>
              <h2 className="kpi-val">{totalProductsCount}</h2>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon-box customers">
              <FiUsers />
            </div>
            <div>
              <span className="kpi-title">Active Customers</span>
              <h2 className="kpi-val">128</h2>
            </div>
          </div>
        </div>

        {/* Tabs Bar */}
        <div className="admin-tabs">
          <button
            className={`admin-tab ${activeTab === "products" ? "active" : ""}`}
            onClick={() => setActiveTab("products")}
          >
            <FiBox /> Products Catalog ({products.length})
          </button>
          <button
            className={`admin-tab ${activeTab === "orders" ? "active" : ""}`}
            onClick={() => setActiveTab("orders")}
          >
            <FiShoppingBag /> Customer Orders ({orders.length})
          </button>
          <button
            className={`admin-tab ${activeTab === "categories" ? "active" : ""}`}
            onClick={() => setActiveTab("categories")}
          >
            <FiLayers /> Categories & Inventory
          </button>
        </div>

        {/* Tab 1: Products Table */}
        {activeTab === "products" && (
          <div className="admin-table-card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Brand</th>
                  <th>Price</th>
                  <th>Discount</th>
                  <th>Rating</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => {
                  const imageSrc =
                    imageMap[p.imageKey] || p.image || "/favicon.svg";

                  return (
                    <tr key={p.id}>
                      <td className="product-table-cell">
                        <img
                          src={imageSrc}
                          alt={p.name}
                          className="table-thumb"
                        />
                        <div>
                          <strong>{p.name}</strong>
                          <small>ID: #{p.id}</small>
                        </div>
                      </td>
                      <td>
                        <span className="badge-tag">{p.category}</span>
                      </td>
                      <td>{p.brand}</td>
                      <td>
                        <strong>₹{p.price}</strong>{" "}
                        {p.originalPrice > p.price && (
                          <small className="strike-price">₹{p.originalPrice}</small>
                        )}
                      </td>
                      <td>{p.discount ? `${p.discount}%` : "-"}</td>
                      <td>★ {p.rating || 4.5}</td>
                      <td className="table-actions">
                        <button
                          className="table-action-btn edit"
                          onClick={() => handleOpenEditModal(p)}
                          title="Edit Product"
                        >
                          <FiEdit />
                        </button>
                        <button
                          className="table-action-btn delete"
                          onClick={() => handleDeleteProduct(p.id)}
                          title="Delete Product"
                        >
                          <FiTrash2 />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Orders Table */}
        {activeTab === "orders" && (
          <div className="admin-table-card">
            {orders.length === 0 ? (
              <p style={{ padding: "40px", textAlign: "center", color: "#666" }}>
                No customer orders received yet.
              </p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer / Address</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.orderId}>
                      <td>
                        <strong>{o.orderId}</strong>
                      </td>
                      <td>
                        <div>
                          <strong>
                            {o.shippingAddress?.fullName || "Customer"}
                          </strong>
                          <p style={{ fontSize: "12px", color: "#666", margin: 0 }}>
                            {o.shippingAddress?.city}, {o.shippingAddress?.state}
                          </p>
                        </div>
                      </td>
                      <td>{o.items?.length || 1} item(s)</td>
                      <td>
                        <strong>
                          ₹{o.pricing?.grandTotal || o.grandTotal || 0}
                        </strong>
                      </td>
                      <td style={{ textTransform: "uppercase", fontSize: "12px" }}>
                        {o.paymentMethod || "COD"}
                      </td>
                      <td>
                        <select
                          className="status-select"
                          value={o.status || ORDER_STATUS.PLACED}
                          onChange={(e) =>
                            handleUpdateOrderStatus(o.orderId, e.target.value)
                          }
                        >
                          <option value={ORDER_STATUS.PLACED}>
                            Order Placed
                          </option>
                          <option value={ORDER_STATUS.PROCESSING}>
                            Processing
                          </option>
                          <option value={ORDER_STATUS.SHIPPED}>Shipped</option>
                          <option value={ORDER_STATUS.DELIVERED}>
                            Delivered
                          </option>
                          <option value={ORDER_STATUS.CANCELLED}>
                            Cancelled
                          </option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* Tab 3: Categories Overview */}
        {activeTab === "categories" && (
          <div className="admin-categories-grid">
            {["Women", "Men", "Beauty", "Electronics", "Home & Living"].map(
              (cat) => {
                const count = products.filter((p) => p.category === cat).length;
                return (
                  <div key={cat} className="admin-cat-card">
                    <h3>{cat}</h3>
                    <p>{count} Products in stock</p>
                    <Link
                      to={`/category/${cat.toLowerCase().replace(" & ", "-")}`}
                      className="cat-view-link"
                    >
                      View Live Collection →
                    </Link>
                  </div>
                );
              }
            )}
          </div>
        )}

        {/* Product Modal */}
        {isModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h3>{editingProduct ? "Edit Product" : "Add New Product"}</h3>
                <button
                  className="close-modal-btn"
                  onClick={() => setIsModalOpen(false)}
                >
                  <FiX />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="modal-form">
                <div className="form-group">
                  <label>Product Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Silk Evening Dress"
                  />
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label>Brand *</label>
                    <input
                      type="text"
                      required
                      value={formData.brand}
                      onChange={(e) =>
                        setFormData({ ...formData, brand: e.target.value })
                      }
                      placeholder="e.g. Zyntra Luxe"
                    />
                  </div>
                  <div className="form-group">
                    <label>Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                    >
                      <option value="Women">Women</option>
                      <option value="Men">Men</option>
                      <option value="Beauty">Beauty</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Home & Living">Home & Living</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label>Selling Price (₹) *</label>
                    <input
                      type="number"
                      required
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({ ...formData, price: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Original / MRP (₹) *</label>
                    <input
                      type="number"
                      required
                      value={formData.originalPrice}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          originalPrice: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Image Key / Asset Reference</label>
                  <select
                    value={formData.imageKey}
                    onChange={(e) =>
                      setFormData({ ...formData, imageKey: e.target.value })
                    }
                  >
                    {Object.keys(imageMap).map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="save-btn">
                    <FiCheck /> {editingProduct ? "Save Changes" : "Create Product"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;
