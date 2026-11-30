import React from "react";
import { Link } from "react-router-dom";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiLinkedin,
  FiArrowRight,
} from "react-icons/fi";
import logo from "../../assets/images/logos/zyntra-logo.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <img src={logo} alt="ZYNTRA" className="footer-logo-img" />
            </Link>
            <p className="footer-desc">
              ZYNTRA is your premier destination for contemporary fashion, curated lifestyle, high-tech electronics, and beauty essentials. Handpicked quality delivered directly to your doorstep.
            </p>
            <div className="social-links">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <FiInstagram />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FiFacebook />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                <FiTwitter />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FiLinkedin />
              </a>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="footer-col">
            <h4 className="footer-title">Categories</h4>
            <ul className="footer-links">
              <li><Link to="/category/women">Women's Fashion</Link></li>
              <li><Link to="/category/men">Men's Fashion</Link></li>
              <li><Link to="/category/beauty">Beauty & Cosmetics</Link></li>
              <li><Link to="/category/electronics">Electronics & Gadgets</Link></li>
              <li><Link to="/category/home-living">Home & Living</Link></li>
              <li><Link to="/category/accessories">Accessories</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer-col">
            <h4 className="footer-title">Customer Care</h4>
            <ul className="footer-links">
              <li><Link to="/orders">Track My Order</Link></li>
              <li><Link to="/account">My Account</Link></li>
              <li><Link to="/cart">Shopping Bag</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
              <li><a href="#faq">Shipping & Returns Policy</a></li>
              <li><a href="#terms">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col newsletter-col">
            <h4 className="footer-title">Stay in Touch</h4>
            <p className="newsletter-text">
              Subscribe to receive exclusive deals, fashion forecasts, and ₹500 off your first purchase!
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for subscribing to ZYNTRA!"); }} className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-btn" aria-label="Subscribe">
                <FiArrowRight />
              </button>
            </form>
            <div className="footer-contact-info">
              <p><FiPhone /> +91 (800) 123-4567</p>
              <p><FiMail /> support@zyntra.com</p>
              <p><FiMapPin /> Bengaluru, Karnataka, India</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ZYNTRA Lifestyle & Retail Inc. All rights reserved.</p>
          <div className="payment-badges">
            <span className="pay-tag">100% Secure Payments</span>
            <span className="pay-tag">UPI</span>
            <span className="pay-tag">Visa / Mastercard</span>
            <span className="pay-tag">Net Banking</span>
            <span className="pay-tag">COD Available</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
