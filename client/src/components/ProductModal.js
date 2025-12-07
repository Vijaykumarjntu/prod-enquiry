import React, { useState } from 'react';
import EnquiryForm from './EnquiryForm';
import './ProductModal.css';

function ProductModal({ product, onClose }) {
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);

  if (!product) return null;

  const handleEnquireClick = () => {
    setShowEnquiryForm(true);
  };

  const handleEnquirySuccess = () => {
    setShowEnquiryForm(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{product.name}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="product-detail">
            <div className="product-detail-image">
              <img 
                src={product.image_url} 
                alt={product.name}
                className="detail-image"
              />
            </div>
            
            <div className="product-detail-info">
              <div className="detail-meta">
                <span className="detail-category">{product.category}</span>
                <span className="detail-price">${parseFloat(product.price).toFixed(2)}</span>
              </div>
              
              <h3 className="detail-title">{product.name}</h3>
              <p className="detail-description">{product.long_desc}</p>
              
              <div className="detail-actions">
                <button 
                  onClick={handleEnquireClick}
                  className="btn btn-primary"
                >
                  Enquire About This Product
                </button>
              </div>
            </div>
          </div>

          {showEnquiryForm && (
            <div className="enquiry-form-section">
              <EnquiryForm 
                productId={product.id}
                productName={product.name}
                onSuccess={handleEnquirySuccess}
                onCancel={() => setShowEnquiryForm(false)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductModal;