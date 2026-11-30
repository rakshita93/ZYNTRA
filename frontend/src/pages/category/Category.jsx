import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { FiFilter, FiX, FiChevronDown } from "react-icons/fi";
import productsData from "../../data/products";
import categoriesData from "../../data/categories";
import ProductCard from "../../components/product/ProductCard";
import "../../styles/pages/category.css";

// Helper to normalize category slugs
const categorySlugMap = {
  women: "Women",
  men: "Men",
  beauty: "Beauty",
  electronics: "Electronics",
  "home-living": "Home & Living",
  accessories: "Accessories",
};

function Category() {
  const { categoryName } = useParams();
  const slug = (categoryName || "").toLowerCase();
  const categoryDisplayName = categorySlugMap[slug] || slug;

  // Find category metadata
  const categoryMeta = categoriesData.find(
    (c) => c.slug === slug || c.id === slug
  );

  // Filter products by category
  const baseProducts = useMemo(() => {
    return productsData.filter((p) => {
      if (slug === "accessories") {
        return (
          p.category === "Accessories" ||
          (p.name || "").toLowerCase().includes("bag") ||
          (p.name || "").toLowerCase().includes("watch") ||
          (p.name || "").toLowerCase().includes("wallet") ||
          (p.name || "").toLowerCase().includes("sunglasses") ||
          (p.name || "").toLowerCase().includes("belt")
        );
      }
      return (
        p.category.toLowerCase() === categoryDisplayName.toLowerCase() ||
        p.category.toLowerCase().replace(" & ", "-") === slug
      );
    });
  }, [slug, categoryDisplayName]);

  // Extract unique brands for this category
  const availableBrands = useMemo(() => {
    const brands = baseProducts.map((p) => p.brand).filter(Boolean);
    return Array.from(new Set(brands));
  }, [baseProducts]);

  // State for filters and sorting
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState("all");
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("recommended");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Toggle brand filter
  const handleBrandChange = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  // Reset filters
  const resetFilters = () => {
    setSelectedBrands([]);
    setPriceRange("all");
    setMinRating(0);
    setSortBy("recommended");
  };

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let result = [...baseProducts];

    // Brand filter
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }

    // Price range
    if (priceRange === "under-500") {
      result = result.filter((p) => p.price < 500);
    } else if (priceRange === "500-1000") {
      result = result.filter((p) => p.price >= 500 && p.price <= 1000);
    } else if (priceRange === "1000-2000") {
      result = result.filter((p) => p.price > 1000 && p.price <= 2000);
    } else if (priceRange === "above-2000") {
      result = result.filter((p) => p.price > 2000);
    }

    // Rating
    if (minRating > 0) {
      result = result.filter((p) => (p.rating || 0) >= minRating);
    }

    // Sorting
    if (sortBy === "price_asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === "newest") {
      result.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
    }

    return result;
  }, [baseProducts, selectedBrands, priceRange, minRating, sortBy]);

  const hasActiveFilters =
    selectedBrands.length > 0 || priceRange !== "all" || minRating > 0;

  return (
    <div className="category-page">
      {/* Category Banner */}
      <div className="category-header-banner">
        <div className="container">
          <div className="category-banner-content">
            <span className="category-badge">COLLECTION</span>
            <h1>{categoryDisplayName}</h1>
            <p>
              {categoryMeta?.description ||
                `Discover our premium handpicked ${categoryDisplayName} collection for exceptional quality and style.`}
            </p>
          </div>
        </div>
      </div>

      <div className="container category-main-container">
        {/* Mobile Filter Toggle */}
        <div className="category-mobile-controls">
          <button
            className="mobile-filter-btn"
            onClick={() => setIsMobileFilterOpen(true)}
          >
            <FiFilter /> Filters {hasActiveFilters && `(${selectedBrands.length + (priceRange !== "all" ? 1 : 0) + (minRating > 0 ? 1 : 0)})`}
          </button>

          <div className="mobile-sort-select">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="recommended">Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        <div className="category-layout">
          {/* Sidebar Filters */}
          <aside
            className={`filter-sidebar ${isMobileFilterOpen ? "mobile-open" : ""}`}
          >
            <div className="sidebar-header">
              <h3>Filters</h3>
              {hasActiveFilters && (
                <button onClick={resetFilters} className="clear-filters-btn">
                  Clear All
                </button>
              )}
              {isMobileFilterOpen && (
                <button
                  className="close-sidebar-btn"
                  onClick={() => setIsMobileFilterOpen(false)}
                >
                  <FiX />
                </button>
              )}
            </div>

            {/* Price Filter */}
            <div className="filter-group">
              <h4 className="filter-group-title">Price Range</h4>
              <label className="radio-label">
                <input
                  type="radio"
                  name="price"
                  checked={priceRange === "all"}
                  onChange={() => setPriceRange("all")}
                />
                <span>All Prices</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="price"
                  checked={priceRange === "under-500"}
                  onChange={() => setPriceRange("under-500")}
                />
                <span>Under ₹500</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="price"
                  checked={priceRange === "500-1000"}
                  onChange={() => setPriceRange("500-1000")}
                />
                <span>₹500 - ₹1,000</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="price"
                  checked={priceRange === "1000-2000"}
                  onChange={() => setPriceRange("1000-2000")}
                />
                <span>₹1,000 - ₹2,000</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="price"
                  checked={priceRange === "above-2000"}
                  onChange={() => setPriceRange("above-2000")}
                />
                <span>Above ₹2,000</span>
              </label>
            </div>

            {/* Brands Filter */}
            {availableBrands.length > 0 && (
              <div className="filter-group">
                <h4 className="filter-group-title">Brands</h4>
                <div className="brands-list">
                  {availableBrands.map((brand) => (
                    <label key={brand} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => handleBrandChange(brand)}
                      />
                      <span>{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Customer Rating */}
            <div className="filter-group">
              <h4 className="filter-group-title">Minimum Rating</h4>
              {[4, 3, 2].map((stars) => (
                <label key={stars} className="radio-label">
                  <input
                    type="radio"
                    name="rating"
                    checked={minRating === stars}
                    onChange={() => setMinRating(stars)}
                  />
                  <span>{stars}★ & above</span>
                </label>
              ))}
              {minRating > 0 && (
                <button
                  onClick={() => setMinRating(0)}
                  className="reset-group-btn"
                >
                  Reset Rating
                </button>
              )}
            </div>

            {isMobileFilterOpen && (
              <button
                className="apply-filters-btn"
                onClick={() => setIsMobileFilterOpen(false)}
              >
                Apply Filters
              </button>
            )}
          </aside>

          {/* Product Feed */}
          <main className="category-feed">
            {/* Top Bar with count and sorting */}
            <div className="category-feed-header">
              <p className="results-count">
                Showing <strong>{filteredProducts.length}</strong> items in{" "}
                <strong>{categoryDisplayName}</strong>
              </p>

              <div className="sort-dropdown-desktop">
                <label htmlFor="sort-select">Sort by:</label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="recommended">Featured / Recommended</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest Arrivals</option>
                </select>
              </div>
            </div>

            {/* Active Filter Tags */}
            {hasActiveFilters && (
              <div className="active-filter-tags">
                {selectedBrands.map((b) => (
                  <span key={b} className="filter-tag">
                    {b}{" "}
                    <button onClick={() => handleBrandChange(b)}>
                      <FiX size={12} />
                    </button>
                  </span>
                ))}
                {priceRange !== "all" && (
                  <span className="filter-tag">
                    Price Filter{" "}
                    <button onClick={() => setPriceRange("all")}>
                      <FiX size={12} />
                    </button>
                  </span>
                )}
                {minRating > 0 && (
                  <span className="filter-tag">
                    {minRating}★+{" "}
                    <button onClick={() => setMinRating(0)}>
                      <FiX size={12} />
                    </button>
                  </span>
                )}
                <button onClick={resetFilters} className="clear-all-tag">
                  Clear All
                </button>
              </div>
            )}

            {/* Grid */}
            {filteredProducts.length > 0 ? (
              <div className="products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="empty-category-state">
                <h3>No Products Found</h3>
                <p>Try clearing some filters or searching for another item.</p>
                <button onClick={resetFilters} className="primary-btn">
                  Reset All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default Category;
