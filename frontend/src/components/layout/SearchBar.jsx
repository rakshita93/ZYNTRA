import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";

function SearchBar({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      if (onClose) onClose();
    }
  };

  return (
    <div className={`search-bar-wrapper ${isOpen ? "open" : ""}`}>
      <form onSubmit={handleSubmit} className="search-form">
        <FiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search for dresses, shirts, laptops, beauty..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus={isOpen}
        />
        {query && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <FiX />
          </button>
        )}
        <button type="submit" className="search-submit-btn">
          Search
        </button>
        {onClose && (
          <button
            type="button"
            className="close-search-btn"
            onClick={onClose}
            aria-label="Close search"
          >
            <FiX />
          </button>
        )}
      </form>
    </div>
  );
}

export default SearchBar;
