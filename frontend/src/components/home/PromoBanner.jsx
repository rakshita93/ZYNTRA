import React from "react";
import { Link } from "react-router-dom";
import "../../styles/home/promoBanner.css";
import menBanner from "../../assets/images/banners/men-banner.png";
import womenBanner from "../../assets/images/banners/women-banner.png";

function PromoBanner() {
  return (
    <section className="promo-section">
      <div className="container promo-container">
        {/* Men's Banner */}
        <div className="promo-card">
          <img src={menBanner} alt="Men Collection" />

          <div className="promo-content">
            <span>NEW COLLECTION</span>
            <h2>Men's Fashion</h2>
            <p>Premium shirts, shoes & accessories up to 50% OFF.</p>
            <Link to="/category/men" className="promo-btn">
              Shop Men
            </Link>
          </div>
        </div>

        {/* Women's Banner */}
        <div className="promo-card">
          <img src={womenBanner} alt="Women Collection" />

          <div className="promo-content">
            <span>NEW ARRIVALS</span>
            <h2>Women's Fashion</h2>
            <p>Dresses, handbags & beauty essentials.</p>
            <Link to="/category/women" className="promo-btn">
              Shop Women
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;
