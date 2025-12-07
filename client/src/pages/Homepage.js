import React, { useState, useEffect,useCallback } from 'react';
import ProductList from '../components/ProductList';
import SearchFilter from '../components/SearchFilter';
import './Homepage.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    page: 1,
    limit: 6
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
    hasNext: false,
    hasPrev: false
  });

  useEffect(() => {
    fetchCategories();
  }, []);

    
// Memoize fetchProducts to prevent unnecessary re-renders
const fetchProducts = useCallback(async () => {
    try {
        setLoading(true);
        setError(null);
        
        const queryParams = new URLSearchParams({
            search: filters.search,
            category: filters.category,
            page: filters.page,
            limit: filters.limit
        }).toString();

        const response = await fetch(`${API_BASE_URL}/products?${queryParams}`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }

        const data = await response.json();
        setProducts(data.products);
        setPagination(data.pagination);
    } catch (err) {
        setError(err.message);
        console.error('Error fetching products:', err);
    } finally {
        setLoading(false);
    }
}, [filters.search, filters.category, filters.page, filters.limit]); // Only depend on filter values


  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);


  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories`);
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const handleSearch = (searchTerm) => {
    setFilters(prev => ({ ...prev, search: searchTerm, page: 1 }));
  };

  const handleCategoryChange = (category) => {
    setFilters(prev => ({ ...prev, category, page: 1 }));
  };

  const handlePageChange = (page) => {
    setFilters(prev => ({ ...prev, page }));
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      category: '',
      page: 1,
      limit: 6
    });
  };

  return (
    <div className="home-page">
      <div className="page-header">
        <h1>Browse Products</h1>
        <p>Find what you're looking for from our curated collection</p>
      </div>

      <SearchFilter
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        onClearFilters={handleClearFilters}
        categories={categories}
        filters={filters}
      />

      {error && (
        <div className="error-message">
          <p>Error: {error}</p>
          <button onClick={fetchProducts} className="btn btn-secondary">
            Try Again
          </button>
        </div>
      )}

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      ) : (
        <>
          <ProductList 
            products={products}
            onProductSelect={() => {}}
          />

          {products.length === 0 && !loading && (
            <div className="no-products">
              <p>No products found matching your criteria.</p>
              <button onClick={handleClearFilters} className="btn btn-primary">
                Clear Filters
              </button>
            </div>
          )}

          {products.length > 0 && (
            <div className="pagination">
              <button
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                disabled={!pagination.hasPrev}
                className="btn btn-secondary"
              >
                Previous
              </button>
              
              <span className="page-info">
                Page {pagination.currentPage} of {pagination.totalPages}
                <span className="total-products">({pagination.totalProducts} products)</span>
              </span>
              
              <button
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                disabled={!pagination.hasNext}
                className="btn btn-secondary"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default HomePage;