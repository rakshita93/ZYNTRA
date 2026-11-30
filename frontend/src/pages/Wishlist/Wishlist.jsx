import React from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiTrash2, FiShoppingCart, FiArrowRight } from "react-icons/fi";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import imageMap from "../../data/imageMap";
import "../../styles/pages/wishlist.css";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page empty-wishlist-wrapper">
        <div className="container">
          <div className="empty-wishlist-card">
            <div className="empty-wishlist-icon">
              <FiHeart />
            </div>
            <h2>Your Wishlist is Empty</h2>
            <p>
              Save your favorite items here while you shop and return to them anytime.
            </p>
            <Link to="/products" className="primary-btn">
              Explore Products <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <h1>My Wishlist ({wishlistItems.length} items)</h1>
          <p>Review items you've saved for later or move them to your bag.</p>
        </div>

        <div className="wishlist-grid">
          {wishlistItems.map((product) => {
            const imageSrc =
              imageMap[product.imageKey] || product.image || "/favicon.svg";

            return (
              <div key={product.id} className="wishlist-card">
                <button
                  className="wishlist-remove-btn"
                  onClick={() => removeFromWishlist(product.id)}
                  title="Remove from wishlist"
                  aria-label="Remove from wishlist"
                >
                  <FiTrash2 />
                </button>

                <Link
                  to={`/product/${product.id}`}
                  className="wishlist-img-link"
                >
                  <img src={imageSrc} alt={product.name} />
                </Link>

                <div className="wishlist-content">
                  <span className="wishlist-brand">{product.brand}</span>
                  <h3 className="wishlist-title">
                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                  </h3>

                  <div className="wishlist-pricing">
                    <span className="current-price">₹{product.price}</span>
                    {product.originalPrice > product.price && (
                      <span className="old-price">₹{product.originalPrice}</span>
                    )}
                  </div>

                  <button
                    className="move-cart-btn"
                    onClick={() => handleMoveToCart(product)}
                  >
                    <FiShoppingCart /> Move to Bag
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Wishlist;
