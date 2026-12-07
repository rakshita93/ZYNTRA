import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { FiFilter, FiX } from "react-icons/fi";
import productsData from "../../data/products";
import ProductCard from "../../components/product/ProductCard";
import "../../styles/pages/category.css";

const ALL_CATEGORIES = [
  "Women",
  "Men",
  "Beauty",
  "Electronics",
  "Home & Living",
];

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read URL query params
  const initialCategory = searchParams.get("category");
  const initialFilter = searchParams.get("filter");
  const initialSearch = searchParams.get("search") || searchParams.get("q") || "";

  // State
  const [selectedCategories, setSelectedCategories] = useState(
    initialCategory ? [initialCategory] : []
  );
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState("all");
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("recommended");
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [prevSearchParams, setPrevSearchParams] = useState(searchParams.toString());

  // Sync with searchParams when URL query changes
  const currentParamsStr = searchParams.toString();
  if (prevSearchParams !== currentParamsStr) {
    setPrevSearchParams(currentParamsStr);
    const q = searchParams.get("search") || searchParams.get("q") || "";
    setSearchQuery(q);
    const cat = searchParams.get("category");
    if (cat) setSelectedCategories([cat]);
    const filt = searchParams.get("filter");
    if (filt === "newArrival") setSortBy("newest");
    if (filt === "deals") setSortBy("deals");
  }

  // Extract unique brands
  const availableBrands = useMemo(() => {
    const brands = productsData.map((p) => p.brand).filter(Boolean);
    return Array.from(new Set(brands));
  }, []);

  const handleCategoryChange = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleBrandChange = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceRange("all");
    setMinRating(0);
    setSortBy("recommended");
    setSearchQuery("");
    setSearchParams({});
  };

  // Filter & Sort
  const filteredProducts = useMemo(() => {
    let result = [...productsData];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Category
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    // Brand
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

    // Filter by new arrival / deals
    if (initialFilter === "newArrival" && sortBy === "recommended") {
      result = result.filter((p) => p.newArrival);
    } else if (initialFilter === "deals" && sortBy === "recommended") {
      result = result.filter((p) => p.discount >= 30);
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
    } else if (sortBy === "deals") {
      result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    }

    return result;
  }, [
    searchQuery,
    selectedCategories,
    selectedBrands,
    priceRange,
    minRating,
    sortBy,
    initialFilter,
  ]);

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    priceRange !== "all" ||
    minRating > 0 ||
    searchQuery.trim().length > 0;

  return (
    <div className="category-page">
      <div className="category-header-banner">
        <div className="container">
          <div className="category-banner-content">
            <span className="category-badge">ALL PRODUCTS</span>
            <h1>Explore Store Catalog</h1>
            <p>
              Browse our complete catalog of fashion, electronics, home decor and
              beauty essentials.
            </p>
          </div>
        </div>
      </div>

      <div className="container category-main-container">
        {/* Mobile controls */}
        <div className="category-mobile-controls">
          <button
            className="mobile-filter-btn"
            onClick={() => setIsMobileFilterOpen(true)}
          >
            <FiFilter /> Filters {hasActiveFilters && "(Active)"}
          </button>

          <div className="mobile-sort-select">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="recommended">Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="newest">New Arrivals</option>
              <option value="deals">Biggest Discounts</option>
            </select>
          </div>
        </div>

        <div className="category-layout">
          {/* Sidebar */}
          <aside
            className={`filter-sidebar ${isMobileFilterOpen ? "mobile-open" : ""}`}
          >
            <div className="sidebar-header">
              <h3>Filter Products</h3>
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

            {/* Category Filter */}
            <div className="filter-group">
              <h4 className="filter-group-title">Categories</h4>
              {ALL_CATEGORIES.map((cat) => (
                <label key={cat} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryChange(cat)}
                  />
                  <span>{cat}</span>
                </label>
              ))}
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

            {/* Brands */}
            <div className="filter-group">
              <h4 className="filter-group-title">Brands</h4>
              <div className="brands-list">
                {availableBrands.map((b) => (
                  <label key={b} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(b)}
                      onChange={() => handleBrandChange(b)}
                    />
                    <span>{b}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Rating */}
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
            <div className="category-feed-header">
              <p className="results-count">
                Showing <strong>{filteredProducts.length}</strong> items
                {searchQuery && (
                  <span>
                    {" "}
                    for "<strong>{searchQuery}</strong>"
                  </span>
                )}
              </p>

              <div className="sort-dropdown-desktop">
                <label htmlFor="sort-all">Sort by:</label>
                <select
                  id="sort-all"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="recommended">Featured</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                  <option value="deals">Biggest Discount</option>
                </select>
              </div>
            </div>

            {/* Active Tags */}
            {hasActiveFilters && (
              <div className="active-filter-tags">
                {searchQuery && (
                  <span className="filter-tag">
                    "{searchQuery}"{" "}
                    <button onClick={() => setSearchQuery("")}>
                      <FiX size={12} />
                    </button>
                  </span>
                )}
                {selectedCategories.map((c) => (
                  <span key={c} className="filter-tag">
                    {c}{" "}
                    <button onClick={() => handleCategoryChange(c)}>
                      <FiX size={12} />
                    </button>
                  </span>
                ))}
                {selectedBrands.map((b) => (
                  <span key={b} className="filter-tag">
                    {b}{" "}
                    <button onClick={() => handleBrandChange(b)}>
                      <FiX size={12} />
                    </button>
                  </span>
                ))}
                <button onClick={resetFilters} className="clear-all-tag">
                  Clear All Filters
                </button>
              </div>
            )}

            {filteredProducts.length > 0 ? (
              <div className="products-grid">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="empty-category-state">
                <h3>No Matching Products Found</h3>
                <p>Try clearing your filters or searching with different keywords.</p>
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

export default Products;
