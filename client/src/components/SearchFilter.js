import React, { useState, useEffect } from 'react';
import './SearchFilter.css';

function SearchFilter({ onSearch, onCategoryChange, onClearFilters, categories, filters }) {
  const [searchTerm, setSearchTerm] = useState(filters.search);
  const [selectedCategory, setSelectedCategory] = useState(filters.category);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, onSearch]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setSelectedCategory(category);
    onCategoryChange(category);
  };

  const handleClearAll = () => {
    setSearchTerm('');
    setSelectedCategory('');
    onClearFilters();
  };

  const hasActiveFilters = searchTerm || selectedCategory;

  return (
    <div className="search-filter">
      <div className="search-box">
        <input
          type="search"
          placeholder="Search products by name or description..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input"
          aria-label="Search products"
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="filter-controls">
        <div className="category-filter">
          <label htmlFor="category-select" className="filter-label">
            Filter by Category:
          </label>
          <select
            id="category-select"
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="category-select"
            aria-label="Select category"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button 
            onClick={handleClearAll}
            className="btn btn-secondary clear-filters-btn"
            aria-label="Clear all filters"
          >
            Clear Filters
          </button>
        )}
      </div>

      {hasActiveFilters && (
        <div className="active-filters">
          <span className="active-filters-label">Active filters:</span>
          {searchTerm && (
            <span className="filter-tag">
              Search: "{searchTerm}"
              <button 
                onClick={() => setSearchTerm('')}
                className="remove-filter"
                aria-label={`Remove search filter: ${searchTerm}`}
              >
                ×
              </button>
            </span>
          )}
          {selectedCategory && (
            <span className="filter-tag">
              Category: {selectedCategory}
              <button 
                onClick={() => setSelectedCategory('')}
                className="remove-filter"
                aria-label={`Remove category filter: ${selectedCategory}`}
              >
                ×
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchFilter;