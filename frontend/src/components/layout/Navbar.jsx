import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiMenu,
  FiX,
  FiLogOut,
  FiPackage,
  FiShield,
  FiChevronDown,
} from "react-icons/fi";
import logo from "../../assets/images/logos/zyntra-logo.png";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";
import SearchBar from "./SearchBar";

function Navbar() {
  const { totalItems } = useCart();
  const { totalWishlist } = useWishlist();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);

  const userMenuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [prevPath, setPrevPath] = useState(location.pathname);

  // Close menus when route changes
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    setIsSearchOpen(false);
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
    setIsCategoryDropdownOpen(false);
  }

  // Click outside to close user dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container navbar-container">
        {/* Mobile Menu Button */}
        <button
          className="mobile-toggle-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Logo */}
        <Link to="/" className="logo">
          <img src={logo} alt="ZYNTRA Logo" className="logo-image" />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="nav-links">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Home
          </Link>

          <Link
            to="/products"
            className={location.pathname === "/products" ? "active" : ""}
          >
            Shop
          </Link>

          {/* Collections Dropdown */}
          <div
            className="nav-dropdown-wrapper"
            onMouseEnter={() => setIsCategoryDropdownOpen(true)}
            onMouseLeave={() => setIsCategoryDropdownOpen(false)}
          >
            <button className="nav-dropdown-btn">
              Categories <FiChevronDown />
            </button>
            {isCategoryDropdownOpen && (
              <div className="nav-dropdown-menu">
                <Link to="/category/women">Women's Fashion</Link>
                <Link to="/category/men">Men's Fashion</Link>
                <Link to="/category/beauty">Beauty & Cosmetics</Link>
                <Link to="/category/electronics">Electronics</Link>
                <Link to="/category/home-living">Home & Living</Link>
                <Link to="/category/accessories">Accessories</Link>
              </div>
            )}
          </div>

          <Link to="/products?filter=newArrival">New Arrivals</Link>
          <Link to="/products?filter=deals">Deals</Link>
        </nav>

        {/* Search Bar - Desktop Inline or Expandable */}
        <div className="navbar-search-desktop">
          <SearchBar />
        </div>

        {/* Action Icons */}
        <div className="nav-icons">
          {/* Mobile search trigger */}
          <button
            className="icon-btn mobile-search-trigger"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label="Search"
          >
            <FiSearch />
          </button>

          {/* Wishlist Link with Badge */}
          <Link to="/wishlist" className="icon-btn" aria-label="Wishlist" title="Wishlist">
            <FiHeart />
            {totalWishlist > 0 && (
              <span className="badge-count wishlist-badge">{totalWishlist}</span>
            )}
          </Link>

          {/* Cart Link with Badge */}
          <Link to="/cart" className="icon-btn" aria-label="Shopping Cart" title="Cart">
            <FiShoppingBag />
            {totalItems > 0 && (
              <span className="badge-count cart-badge">{totalItems}</span>
            )}
          </Link>

          {/* User Profile / Account Dropdown */}
          <div className="user-menu-wrapper" ref={userMenuRef}>
            <button
              className="icon-btn user-btn"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              aria-label="User Account"
              title={isAuthenticated ? user?.name : "Sign In"}
            >
              <FiUser />
              {isAuthenticated && <span className="user-dot"></span>}
            </button>

            {isUserMenuOpen && (
              <div className="user-dropdown-menu">
                {isAuthenticated ? (
                  <>
                    <div className="user-dropdown-header">
                      <p className="user-dropdown-name">{user?.name}</p>
                      <p className="user-dropdown-email">{user?.email}</p>
                      <span className="user-dropdown-role">{user?.role}</span>
                    </div>

                    <div className="user-dropdown-divider"></div>

                    <Link to="/account" className="dropdown-item">
                      <FiUser /> My Profile
                    </Link>

                    <Link to="/orders" className="dropdown-item">
                      <FiPackage /> My Orders
                    </Link>

                    {isAdmin && (
                      <Link to="/admin" className="dropdown-item admin-link">
                        <FiShield /> Admin Dashboard
                      </Link>
                    )}

                    <div className="user-dropdown-divider"></div>

                    <button onClick={handleLogout} className="dropdown-item logout-btn">
                      <FiLogOut /> Logout
                    </button>
                  </>
                ) : (
                  <>
                    <div className="user-dropdown-header">
                      <p className="user-welcome">Welcome to ZYNTRA</p>
                      <small>Sign in to manage orders & saved items</small>
                    </div>

                    <div className="user-auth-buttons">
                      <Link to="/login" className="btn-primary-small">
                        Login
                      </Link>
                      <Link to="/register" className="btn-secondary-small">
                        Register
                      </Link>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Search Drawer */}
      {isSearchOpen && (
        <div className="mobile-search-overlay">
          <SearchBar isOpen={true} onClose={() => setIsSearchOpen(false)} />
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-drawer">
          <div className="mobile-menu-header">
            <h3>Menu</h3>
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <FiX />
            </button>
          </div>
          <div className="mobile-nav-links">
            <Link to="/">Home</Link>
            <Link to="/products">All Products</Link>
            <div className="mobile-categories-group">
              <span className="mobile-group-title">Categories</span>
              <Link to="/category/women">Women's Fashion</Link>
              <Link to="/category/men">Men's Fashion</Link>
              <Link to="/category/beauty">Beauty</Link>
              <Link to="/category/electronics">Electronics</Link>
              <Link to="/category/home-living">Home & Living</Link>
              <Link to="/category/accessories">Accessories</Link>
            </div>
            <Link to="/products?filter=newArrival">New Arrivals</Link>
            <Link to="/products?filter=deals">Deals & Offers</Link>
            <div className="mobile-user-links">
              {isAuthenticated ? (
                <>
                  <Link to="/account">My Account</Link>
                  <Link to="/orders">My Orders</Link>
                  {isAdmin && <Link to="/admin">Admin Dashboard</Link>}
                  <button onClick={handleLogout} className="mobile-logout-btn">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="mobile-login-link">
                    Login
                  </Link>
                  <Link to="/register">Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
