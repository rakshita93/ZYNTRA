import React from "react";
import { Link } from "react-router-dom";
import "../../styles/home/hero.css";
import heroModel from "../../assets/images/hero/hero-model.png";
import {
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiAward,
} from "react-icons/fi";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">
        {/* Left Side */}
        <div className="hero-left">
          <span className="hero-tag">NEW SEASON COLLECTION</span>

          <h1>
            Elevate Your Style.
            <br />
            Shop Effortlessly.
          </h1>

          <p>
            Discover premium fashion, electronics, beauty, lifestyle and home
            essentials carefully curated for every occasion.
          </p>

          <Link to="/products" className="shop-btn" style={{ display: "inline-block", textAlign: "center" }}>
            Shop Now →
          </Link>

          <div className="hero-features">
            <div className="feature-item">
              <div className="feature-icon">
                <FiTruck />
              </div>
              <div>
                <h4>Free Delivery</h4>
                <p>On orders above ₹500</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <FiShield />
              </div>
              <div>
                <h4>Secure Checkout</h4>
                <p>100% Protected Payments</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <FiRefreshCw />
              </div>
              <div>
                <h4>Easy Returns</h4>
                <p>7-day hassle-free returns</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <FiAward />
              </div>
              <div>
                <h4>Curated Quality</h4>
                <p>Certified authentic brands</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="hero-right">
          <div className="hero-image-wrapper">
            <img src={heroModel} alt="Fashion Model" className="hero-image" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
