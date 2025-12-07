import React, { useState } from 'react';
import ProductModal from './ProductModal';
import './ProductList.css';

function ProductList({ products }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  if (products.length === 0) {
    return null;
  }

  return (
    <>
      <div className="product-grid">
        {products.map(product => (
          <div 
            key={product.id} 
            className="product-card"
            onClick={() => handleProductClick(product)}
          >
            <div className="product-image-container">
              <img 
                src={product.image_url} 
                alt={product.name}
                className="product-image"
                loading="lazy"
              />
              <span className="product-category">{product.category}</span>
            </div>
            <div className="product-info">
              <h3 className="product-title">{product.name}</h3>
              <p className="product-description">{product.short_desc}</p>
              <div className="product-footer">
                <span className="product-price">${parseFloat(product.price).toFixed(2)}</span>
                <button className="btn-view-details">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}

export default ProductList;