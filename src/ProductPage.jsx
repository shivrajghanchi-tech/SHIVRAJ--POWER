import React, { useState } from 'react';

const ProductPage = ({ product, onBack, onAddToCart, onNavigate }) => {
  const initialImage = (product.images && product.images.length > 0) ? product.images[0] : (product.image || "/images/hero_battery.png");
  const [mainMedia, setMainMedia] = useState({ type: 'image', url: initialImage });

  const allImages = product.images || [product.image];

  return (
    <div className="product-detail-page fade-in">
      <div className="container">
        <div className="breadcrumb no-print">
          <button onClick={onBack} className="back-link">← Back to Batteries</button>
          <span>/</span>
          <span>{product.category || 'Premium Replacement'}</span>
          <span>/</span>
          <span className="current">{product.title}</span>
        </div>

        <div className="product-layout">
          {/* Left: Thumbnails */}
          <div className="thumbnail-list no-print">
            {allImages.map((img, i) => (
              <div key={i} className={`thumb-item ${mainMedia.url === img ? 'active' : ''}`} onClick={() => setMainMedia({ type: 'image', url: img })}>
                <img src={img} alt={`thumbnail-${i}`} />
              </div>
            ))}
            {product.video && (
              <div className={`thumb-item video-thumb ${mainMedia.type === 'video' ? 'active' : ''}`} onClick={() => setMainMedia({ type: 'video', url: product.video })}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>
                <span>VIDEO</span>
              </div>
            )}
          </div>

          {/* Center: Main Media Area */}
          <div className="product-main-area">
            <div className="main-media-wrapper">
              {mainMedia.type === 'video' ? (
                <video src={mainMedia.url} controls autoPlay className="main-video" />
              ) : (
                <img src={mainMedia.url} alt={product.title} className="zoom-image" />
              )}
            </div>


          </div>

          {/* Right: Info Area (Simplified) */}
          <div className="product-info-panel">
            <div className="info-header">
              <h1 className="product-title-large">
                Premium {product.title} Replacement Battery: {product.sku || 'High Capacity'} Cobalt Cells, Long Life Cycle.
              </h1>
              <a href="#" className="visit-store gold-text">Visit the Shivraj Power Store</a>
              <div className="ratings">
                <span className="stars">★★★★★</span>
                <span className="rating-count">4.6 (1,204) | Search this page</span>
              </div>
            </div>

            <div className="pricing-simple">
               <span className="currency">₹</span>
               <span className="amount">{product.amount || product.price}</span>
            </div>

            <div className="purchase-actions-simple no-print">
               <button className="btn-buy-now amazon-yellow" onClick={() => onAddToCart(product)}>Add to Bag</button>
               <button className="btn-buy-now amazon-orange" onClick={() => { onAddToCart(product); onNavigate('checkout'); }}>Buy Now</button>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .product-detail-page {
          padding-top: 150px;
          padding-bottom: 80px;
          min-height: 100vh;
          background: #fff;
          color: #0f1111;
        }
        .dark-theme .product-detail-page {
          background: #0f1111;
          color: #fff;
        }

        .breadcrumb {
          font-size: 0.8rem;
          margin-bottom: 20px;
          display: flex;
          gap: 10px;
          color: #565959;
          background: transparent !important;
        }
        .breadcrumb .back-link { background: transparent; color: #007185; border: none; cursor: pointer; padding: 0; font-size: 0.8rem; }
        .breadcrumb .current { color: #0f1111; font-weight: 700; }
        .dark-theme .breadcrumb .current { color: #fff; }

        .product-layout {
          display: grid;
          grid-template-columns: 60px 1.5fr 1fr;
          gap: 40px;
          align-items: flex-start;
        }

        .thumbnail-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .thumb-item {
          width: 50px;
          height: 50px;
          border: 1px solid #ddd;
          border-radius: 4px;
          overflow: hidden;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
        }
        .thumb-item.active { border-color: #e77600; box-shadow: 0 0 3px 2px rgba(228,121,17,0.5); }
        .thumb-item img { width: 100%; height: 100%; object-fit: contain; }
        .video-thumb { flex-direction: column; font-size: 0.6rem; color: #565959; }

        .main-media-wrapper {
          text-align: center;
          margin-bottom: 40px;
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          min-height: 400px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .zoom-image, .main-video {
          max-width: 100%;
          max-height: 500px;
          object-fit: contain;
        }



        .product-title-large {
          font-size: 1.6rem;
          font-weight: 500;
          line-height: 1.3;
          margin-bottom: 10px;
        }
        .visit-store { font-size: 0.85rem; text-decoration: none; display: block; margin-bottom: 10px; }
        .ratings { display: flex; align-items: center; gap: 5px; font-size: 0.85rem; margin-bottom: 20px; }
        .stars { color: #ffa41c; font-size: 1rem; }
        .rating-count, .search-link { color: #007185; }

        .pricing-simple {
           margin-bottom: 30px;
           display: flex;
           align-items: flex-start;
           gap: 2px;
        }
        .currency { font-size: 1.2rem; margin-top: 5px; }
        .amount { font-size: 2.5rem; font-weight: 500; }

        .purchase-actions-simple {
           display: flex;
           flex-direction: column;
           gap: 15px;
           max-width: 300px;
        }
        .btn-buy-now {
          border: none;
          padding: 15px;
          border-radius: 30px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          width: 100%;
          transition: transform 0.2s;
        }
        .btn-buy-now:hover { transform: scale(1.02); }
        .amazon-yellow { background: #ffd814; color: #0f1111; }
        .amazon-orange { background: #ffa41c; color: #0f1111; }

        @media (max-width: 768px) {
          .product-layout { grid-template-columns: 1fr; }
          .thumbnail-list { flex-direction: row; order: 2; overflow-x: auto; padding-bottom: 10px; }
          .product-main-area { order: 1; }
          .product-info-panel { order: 3; }
        }
        `}} />
    </div>
  );
};

export default ProductPage;
