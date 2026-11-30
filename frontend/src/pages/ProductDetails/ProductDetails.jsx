import "../../styles/pages/productDetails.css";
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  FiHeart,
  FiShoppingCart,
  FiStar,
  FiCheck,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiArrowLeft,
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import productsData from "../../data/products";
import imageMap from "../../data/imageMap";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import ProductCard from "../../components/product/ProductCard";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("Default");
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  // Find product by id
  const product = productsData.find((p) => p.id === parseInt(id, 10));

  useEffect(() => {
    window.scrollTo(0, 0);
    setQuantity(1);
  }, [id]);

  if (!product) {
    return (
      <div className="container" style={{ padding: "100px 20px", textAlign: "center" }}>
        <h2>Product Not Found</h2>
        <p style={{ margin: "16px 0 24px", color: "#666" }}>
          The product you are looking for does not exist or has been removed.
        </p>
        <Link to="/products" className="primary-btn">
          Back to Shop
        </Link>
      </div>
    );
  }

  const isFavorited = isInWishlist(product.id);
  const imageSrc = imageMap[product.imageKey] || product.image;

  // Determine size options based on category
  const isFashion = ["Women", "Men"].includes(product.category);
  const isShoe = (product.name || "").toLowerCase().includes("shoe") || (product.name || "").toLowerCase().includes("sneaker");
  const sizes = isShoe
    ? ["UK 7", "UK 8", "UK 9", "UK 10"]
    : isFashion
    ? ["XS", "S", "M", "L", "XL"]
    : ["Standard"];

  const colors = ["Default", "Black", "Navy Blue", "Olive"];

  // Related products from same category
  const relatedProducts = productsData
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    navigate("/checkout");
  };

  return (
    <div className="product-details-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/">Home</Link> /{" "}
          <Link to={`/category/${product.category.toLowerCase().replace(" & ", "-")}`}>
            {product.category}
          </Link>{" "}
          / <span>{product.name}</span>
        </div>

        {/* Back Link */}
        <button onClick={() => navigate(-1)} className="back-btn">
          <FiArrowLeft /> Back
        </button>

        {/* Main Details Grid */}
        <div className="product-details-grid">
          {/* Left: Product Image */}
          <div className="product-gallery">
            <div className="main-image-frame">
              {product.discount > 0 && (
                <span className="details-discount-badge">
                  {product.discount}% OFF
                </span>
              )}
              <img src={imageSrc} alt={product.name} className="details-main-img" />
            </div>
          </div>

          {/* Right: Info & Actions */}
          <div className="product-info-panel">
            <span className="details-brand">{product.brand}</span>
            <h1 className="details-title">{product.name}</h1>

            {/* Ratings */}
            <div className="details-rating-row">
              <div className="rating-pill">
                <FiStar className="star-icon" />
                <span>{product.rating || 4.8}</span>
              </div>
              <span className="reviews-count">
                {product.reviews || 128} Verified Ratings & Reviews
              </span>
            </div>

            {/* Pricing */}
            <div className="details-pricing">
              <span className="details-price">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="details-old-price">₹{product.originalPrice}</span>
                  <span className="details-save-tag">
                    Save ₹{product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>
            <p className="tax-inclusive">Inclusive of all taxes</p>

            {/* Sizes */}
            {sizes.length > 1 && (
              <div className="option-section">
                <div className="option-header">
                  <span className="option-title">Select Size</span>
                </div>
                <div className="size-selector">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      className={`size-btn ${selectedSize === s ? "active" : ""}`}
                      onClick={() => setSelectedSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="option-section">
              <span className="option-title">Quantity</span>
              <div className="quantity-control">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="qty-btn"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="qty-number">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="qty-btn"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="details-action-buttons">
              <button
                className={`details-add-cart-btn ${added ? "added" : ""}`}
                onClick={handleAddToCart}
              >
                {added ? (
                  <>
                    <FiCheck /> Added to Bag
                  </>
                ) : (
                  <>
                    <FiShoppingCart /> Add to Bag
                  </>
                )}
              </button>

              <button className="details-buy-btn" onClick={handleBuyNow}>
                Buy Now
              </button>

              <button
                className={`details-wishlist-btn ${isFavorited ? "active" : ""}`}
                onClick={() => toggleWishlist(product)}
                aria-label="Wishlist"
                title={isFavorited ? "Remove from Wishlist" : "Save to Wishlist"}
              >
                {isFavorited ? <FaHeart color="#D32F2F" /> : <FiHeart />}
              </button>
            </div>

            {/* Highlights */}
            <div className="delivery-highlights">
              <div className="highlight-item">
                <FiTruck className="highlight-icon" />
                <div>
                  <strong>Free Express Shipping</strong>
                  <p>On all prepaid and cod orders over ₹500</p>
                </div>
              </div>
              <div className="highlight-item">
                <FiRefreshCw className="highlight-icon" />
                <div>
                  <strong>7 Days Easy Return</strong>
                  <p>Hassle-free exchange and instant returns</p>
                </div>
              </div>
              <div className="highlight-item">
                <FiShield className="highlight-icon" />
                <div>
                  <strong>100% Authentic Guarantee</strong>
                  <p>Direct from verified brand partner warehouse</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs: Description & Specs */}
        <div className="product-tabs-section">
          <div className="tabs-nav">
            <button
              className={`tab-btn ${activeTab === "description" ? "active" : ""}`}
              onClick={() => setActiveTab("description")}
            >
              Description & Highlights
            </button>
            <button
              className={`tab-btn ${activeTab === "specs" ? "active" : ""}`}
              onClick={() => setActiveTab("specs")}
            >
              Product Specifications
            </button>
            <button
              className={`tab-btn ${activeTab === "reviews" ? "active" : ""}`}
              onClick={() => setActiveTab("reviews")}
            >
              Customer Reviews ({product.reviews || 48})
            </button>
          </div>

          <div className="tab-content">
            {activeTab === "description" && (
              <div className="tab-pane">
                <p>
                  Experience exquisite craftsmanship and premium comfort with the{" "}
                  <strong>{product.name}</strong> from {product.brand}. Designed to
                  seamlessly blend timeless aesthetics with modern versatility,
                  this piece makes a distinguished statement for every setting.
                </p>
                <ul className="details-bullets">
                  <li>Premium hand-selected materials for unmatched longevity.</li>
                  <li>Ergonomically engineered for maximum everyday comfort.</li>
                  <li>Color-fast and durable structure through repeated wear.</li>
                  <li>Original brand packaging with certificate of authenticity.</li>
                </ul>
              </div>
            )}

            {activeTab === "specs" && (
              <div className="tab-pane specs-pane">
                <div className="spec-row">
                  <span className="spec-name">Brand</span>
                  <span className="spec-val">{product.brand}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-name">Category</span>
                  <span className="spec-val">{product.category}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-name">Item Code</span>
                  <span className="spec-val">ZYN-PRD-00{product.id}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-name">Country of Origin</span>
                  <span className="spec-val">India</span>
                </div>
                <div className="spec-row">
                  <span className="spec-name">Care Instructions</span>
                  <span className="spec-val">Gentle machine wash or wipe clean</span>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="tab-pane reviews-pane">
                <div className="reviews-summary">
                  <div className="big-rating">{product.rating} ★</div>
                  <div>
                    <h4>Overall Rating</h4>
                    <p>Based on {product.reviews} customer experiences</p>
                  </div>
                </div>
                <div className="sample-reviews">
                  <div className="review-card">
                    <div className="review-header">
                      <strong>Priya S.</strong>
                      <span className="review-stars">★★★★★</span>
                    </div>
                    <p>
                      Absolutely loved the quality! The fit was perfect and the delivery
                      arrived 2 days earlier than expected.
                    </p>
                    <small>Verified Buyer • 2 weeks ago</small>
                  </div>
                  <div className="review-card">
                    <div className="review-header">
                      <strong>Rahul M.</strong>
                      <span className="review-stars">★★★★☆</span>
                    </div>
                    <p>
                      Super comfortable and looks just like the picture. Highly
                      recommended for anyone looking for premium quality.
                    </p>
                    <small>Verified Buyer • 1 month ago</small>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="related-products-section">
            <h2 className="section-title">Similar Products You May Love</h2>
            <div className="products-grid">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;

