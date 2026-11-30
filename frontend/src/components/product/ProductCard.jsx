import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiShoppingCart, FiStar, FiCheck } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import "../../styles/product/productCard.css";
import imageMap from "../../data/imageMap";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [added, setAdded] = useState(false);

  const isFavorited = isInWishlist(product.id);
  const imageSrc = imageMap[product.imageKey] || product.image || "/favicon.svg";

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="product-card">
      {product.discount > 0 && (
        <span className="discount-badge">
          {product.discount}% OFF
        </span>
      )}

      <button
        className={`wishlist-btn ${isFavorited ? "active" : ""}`}
        onClick={handleToggleWishlist}
        title={isFavorited ? "Remove from Wishlist" : "Add to Wishlist"}
        aria-label="Wishlist"
      >
        {isFavorited ? <FaHeart color="#D32F2F" /> : <FiHeart />}
      </button>

      <Link to={`/product/${product.id}`} className="product-image-link">
        <img
          src={imageSrc}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
      </Link>

      <div className="product-info">
        <p className="product-brand">{product.brand}</p>

        <h3 className="product-title">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>

        <div className="rating">
          <FiStar className="star-icon" />
          <span>{product.rating || 4.5}</span>
          <small>({product.reviews || 48})</small>
        </div>

        <div className="price">
          <span className="current-price">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="old-price">₹{product.originalPrice}</span>
          )}
        </div>

        <button
          className={`cart-btn ${added ? "added" : ""}`}
          onClick={handleAddToCart}
        >
          {added ? (
            <>
              <FiCheck /> Added!
            </>
          ) : (
            <>
              <FiShoppingCart /> Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
