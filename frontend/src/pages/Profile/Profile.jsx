import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiPackage,
  FiHeart,
  FiShield,
  FiLogOut,
  FiEdit3,
  FiPlus,
  FiCheck,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import "../../styles/pages/profile.css";

function Profile() {
  const { user, isAdmin, updateProfile, addAddress, logout } = useAuth();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
  });

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    name: "Home",
    street: "",
    city: "",
    state: "",
    pincode: "",
    phone: user?.phone || "",
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.street || !newAddress.city) return;
    addAddress(newAddress);
    setShowAddressForm(false);
    setNewAddress({
      name: "Home",
      street: "",
      city: "",
      state: "",
      pincode: "",
      phone: user?.phone || "",
    });
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user) {
    return (
      <div className="profile-page">
        <div className="container" style={{ textAlign: "center", padding: "100px 20px" }}>
          <h2>Please Sign In</h2>
          <p style={{ margin: "16px 0 24px", color: "#666" }}>
            Sign in to access your personal profile, addresses, and order history.
          </p>
          <Link to="/login" className="primary-btn">
            Sign In Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <div className="profile-avatar-circle">
            {user.name ? user.name[0].toUpperCase() : "U"}
          </div>
          <div>
            <h1>{user.name}</h1>
            <p className="profile-meta">
              <span>{user.email}</span> •{" "}
              <span className="profile-badge">{user.role || "customer"}</span>
            </p>
          </div>
        </div>

        <div className="profile-grid">
          {/* Left Navigation Card */}
          <div className="profile-nav-card">
            <Link to="/orders" className="profile-nav-link">
              <FiPackage /> My Orders
            </Link>
            <Link to="/wishlist" className="profile-nav-link">
              <FiHeart /> My Wishlist
            </Link>
            {isAdmin && (
              <Link to="/admin" className="profile-nav-link admin-nav-link">
                <FiShield /> Admin Dashboard
              </Link>
            )}
            <button onClick={handleLogout} className="profile-nav-link logout-nav-link">
              <FiLogOut /> Logout
            </button>
          </div>

          {/* Right Details Area */}
          <div className="profile-main-content">
            {/* Personal Details */}
            <div className="profile-card">
              <div className="profile-card-header">
                <h3>Personal Information</h3>
                <button
                  className="edit-toggle-btn"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  <FiEdit3 /> {isEditing ? "Cancel" : "Edit"}
                </button>
              </div>

              {isEditing ? (
                <form onSubmit={handleSaveProfile} className="profile-edit-form">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      required
                    />
                  </div>
                  <button type="submit" className="save-btn">
                    <FiCheck /> Save Changes
                  </button>
                </form>
              ) : (
                <div className="info-display-grid">
                  <div className="info-box">
                    <span className="info-label">Full Name</span>
                    <strong className="info-val">{user.name}</strong>
                  </div>
                  <div className="info-box">
                    <span className="info-label">Email Address</span>
                    <strong className="info-val">{user.email}</strong>
                  </div>
                  <div className="info-box">
                    <span className="info-label">Phone</span>
                    <strong className="info-val">{user.phone || "Not added yet"}</strong>
                  </div>
                  <div className="info-box">
                    <span className="info-label">Account Role</span>
                    <strong className="info-val" style={{ textTransform: "capitalize" }}>
                      {user.role}
                    </strong>
                  </div>
                </div>
              )}
            </div>

            {/* Saved Addresses */}
            <div className="profile-card">
              <div className="profile-card-header">
                <h3>Saved Delivery Addresses</h3>
                <button
                  className="add-address-btn"
                  onClick={() => setShowAddressForm(!showAddressForm)}
                >
                  <FiPlus /> {showAddressForm ? "Cancel" : "Add Address"}
                </button>
              </div>

              {showAddressForm && (
                <form onSubmit={handleAddAddress} className="address-form-box">
                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Label</label>
                      <input
                        type="text"
                        placeholder="Home / Work / Other"
                        value={newAddress.name}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, name: e.target.value })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        type="tel"
                        value={newAddress.phone}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, phone: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Street Address</label>
                    <input
                      type="text"
                      required
                      placeholder="Building, street, flat"
                      value={newAddress.street}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, street: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-row-3">
                    <div className="form-group">
                      <label>City</label>
                      <input
                        type="text"
                        required
                        value={newAddress.city}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, city: e.target.value })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label>State</label>
                      <input
                        type="text"
                        required
                        value={newAddress.state}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, state: e.target.value })
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label>Pincode</label>
                      <input
                        type="text"
                        required
                        value={newAddress.pincode}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, pincode: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <button type="submit" className="save-btn">
                    Save Address
                  </button>
                </form>
              )}

              <div className="addresses-list">
                {(user.addresses || []).length > 0 ? (
                  user.addresses.map((addr) => (
                    <div key={addr.id} className="address-card">
                      <div className="address-card-top">
                        <span className="address-tag">{addr.name}</span>
                        {addr.isDefault && (
                          <span className="default-tag">Default</span>
                        )}
                      </div>
                      <p className="address-text">{addr.street}</p>
                      <p className="address-city">
                        {addr.city}, {addr.state} - {addr.pincode}
                      </p>
                      <p className="address-phone">Phone: {addr.phone}</p>
                    </div>
                  ))
                ) : (
                  <p className="no-address-text">
                    No addresses saved yet. Click "Add Address" above to save one.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
