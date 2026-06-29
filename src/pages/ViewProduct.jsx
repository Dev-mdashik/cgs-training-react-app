import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useParams } from 'react-router';
import { getProductById } from '../services/utils/productService';

const ViewProduct = () => {
    const { id } = useParams();
    const [product, setProduct] = useState();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState();

    const getProduct = async () => {
        try {
            setLoading(true)
            const res = await getProductById(id);
            setLoading(false)
            if (res.status === 'Success') {
                setProduct(res.data)
            }
        } catch (e) {
            setLoading(false);
            setError(e.message);
        }
    }

    useEffect(() => {
        getProduct()
    }, [])

    if (loading) {
        return (
            <div className="view-product-status-container">
                <div className="status-spinner-wrap">
                    <div className="loading-spinner"></div>
                    <p>Loading Product details...</p>
                </div>
            </div>
        );
    }
    
    if (error) {
        return (
            <div className="view-product-status-container">
                <div className="status-error-wrap">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="error-icon"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                    <p>Error: {error}</p>
                    <Link to="/" className="back-link-btn">Back to Products</Link>
                </div>
            </div>
        );
    }
    
    if (!product) {
        return (
            <div className="view-product-status-container">
                <div className="status-error-wrap">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="error-icon"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
                    <p>No product found</p>
                    <Link to="/" className="back-link-btn">Back to Products</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="view-product-container">
            <div className="view-header">
                <Link to={'/'} className="back-link-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="back-icon"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    <span>Back to Products</span>
                </Link>
                <h2 className="form-title">View Product</h2>
            </div>
            
            <div className="view-product-card-layout">
                <div className="view-product-left-col">
                    <div className="view-product-image-card">
                        <img src={product.img} alt={product.name} className="view-product-image" />
                    </div>
                    
                    <div className="product-purchase-actions">
                        <button className="purchase-btn add-cart-purchase-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="purchase-icon"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                            <span>Add to Cart</span>
                        </button>
                        <button className="purchase-btn buy-now-purchase-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="purchase-icon"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            <span>Buy Now</span>
                        </button>
                    </div>
                </div>
                
                <div className="view-product-right-col">
                    <div className="view-product-badge-row">
                        <span className="product-view-brand-badge">{product.brand}</span>
                        <span className="product-view-cat-badge">{product.category}</span>
                    </div>
                    
                    <h1 className="product-view-name">{product.name}</h1>
                    
                    <div className="product-view-price-section">
                        <span className="price-label">Price</span>
                        <h2 className="product-view-price-value">${product.price}</h2>
                    </div>

                    <div className="product-view-specs">
                        <div className="spec-item">
                            <span className="spec-title">Availability</span>
                            <span className="spec-value in-stock">In Stock</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-title">Category</span>
                            <span className="spec-value">{product.category || 'N/A'}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-title">Brand Partner</span>
                            <span className="spec-value">{product.brand || 'N/A'}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-title">Shipping</span>
                            <span className="spec-value">Free Nationwide Delivery</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ViewProduct;