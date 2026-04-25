import React, { useState, useEffect } from 'react';
import ProductPage from './ProductPage';

const Navbar = ({ cartCount, onCartClick, onSearchClick, theme, onThemeToggle, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <div className="logo gold-text" onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>SHIVRAJ POWER</div>

        <ul className="nav-links desktop-only">
          <li><a href="#home">Home</a></li>
          <li><a href="#collection">Batteries</a></li>
          <li><a href="#about">Excellence</a></li>
          <li><a href="#contact">Support</a></li>
          <li><button onClick={() => onNavigate('login')} className="nav-btn-text">Login</button></li>
        </ul>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={onThemeToggle} aria-label="Toggle Theme">
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            )}
          </button>
          <button className="search-btn" onClick={onSearchClick} aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>
          <button className="settings-btn" onClick={() => onNavigate('settings')} aria-label="Settings">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>
          </button>
          <button className="cart-btn" onClick={onCartClick} aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
            <span className="cart-count">{cartCount}</span>
          </button>
          <button className="menu-toggle mobile-only" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle Menu">
            {isMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-links">
          <li><a href="#home" onClick={closeMenu}>Home</a></li>
          <li><a href="#collection" onClick={closeMenu}>Batteries</a></li>
          <li><a href="#about" onClick={closeMenu}>Excellence</a></li>
          <li><a href="#contact" onClick={closeMenu}>Support</a></li>
          <li><button onClick={() => { onNavigate('settings'); closeMenu(); }}>Settings</button></li>
          <li><button onClick={() => { onNavigate('login'); closeMenu(); }}>Login</button></li>
        </ul>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 30px 0;
          transition: var(--transition);
        }
        .navbar.scrolled {
          padding: 15px 0;
          background: var(--nav-bg);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--glass-border);
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 1.5rem;
          letter-spacing: 4px;
        }
        .nav-links {
          display: flex;
          gap: 40px;
          align-items: center;
        }
        .nav-links a, .nav-btn-text {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-secondary);
          font-weight: 500;
          background: transparent;
        }
        .nav-links a:hover, .nav-btn-text:hover {
          color: var(--accent-gold);
        }
        .nav-actions {
          display: flex;
          gap: 10px;
          align-items: center;
        }
        .nav-actions button {
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 10px;
          border-radius: 50%;
          background: transparent;
          transition: var(--transition);
          border: 1px solid transparent;
        }
        .nav-actions button:hover {
          color: var(--accent-gold);
          background: var(--glass);
          border-color: var(--glass-border);
        }
        .cart-btn {
          position: relative;
        }
        .cart-count {
          position: absolute;
          top: 0;
          right: 0;
          background: var(--accent-gold);
          color: #000;
          font-size: 0.65rem;
          font-weight: 800;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translate(25%, -25%);
        }

        .mobile-only { display: none; }
        .desktop-only { display: flex; }

        .mobile-menu {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background: var(--bg-primary);
          z-index: 999;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translateY(-100%);
          transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .mobile-menu.open {
          transform: translateY(0);
        }
        .mobile-links {
          list-style: none;
          text-align: center;
        }
        .mobile-links li {
          margin: 30px 0;
        }
        .mobile-links a, .mobile-links button {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          text-transform: uppercase;
          letter-spacing: 2px;
          background: transparent;
        }
        .mobile-links a:hover, .mobile-links button:hover {
          color: var(--accent-gold);
        }

        @media (max-width: 992px) {
          .desktop-only { display: none; }
          .mobile-only { display: flex; }
          .navbar { padding: 20px 0; }
        }
       `}} />
    </nav>
  );
};

const CartDrawer = ({ isOpen, items, onClose, onRemove, onNavigate }) => (
  <div className={`cart-drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
    <div className={`cart-drawer ${isOpen ? 'open' : ''}`} onClick={e => e.stopPropagation()}>
      <div className="drawer-header">
        <h2>Your Bag <span className="item-count">({items.length})</span></h2>
        <button className="close-btn" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
      <div className="drawer-content">
        {items.length === 0 ? (
          <div className="empty-cart">
            <p>Your bag is empty.</p>
            <a href="#collection" className="btn-primary" onClick={onClose}>Explore Collection</a>
          </div>
        ) : (
          <ul className="cart-items">
            {(() => {
              const grouped = {};
              items.forEach(item => {
                if (!grouped[item.title]) grouped[item.title] = { ...item, qty: 0 };
                grouped[item.title].qty += 1;
              });
              return Object.values(grouped).map((item, i) => (
                <li key={i} className="cart-item glass-card">
                  <div className="item-img"><img src={item.image} alt={item.title} /></div>
                  <div className="item-details">
                    <h4>{item.title}</h4>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p className="gold-text">₹{item.price}</p>
                      <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>{item.qty}x</span>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => onRemove(items.findIndex(it => it.title === item.title))}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                </li>
              ));
            })()}
          </ul>
        )}
      </div>
      {items.length > 0 && (
        <div className="drawer-footer">
          <div className="total">
            <span>Total</span>
            <span>₹{items.reduce((sum, item) => sum + parseInt(item.price.replace(',', '')), 0).toLocaleString()}</span>
          </div>
          <button className="btn-primary checkout-btn" onClick={() => {
            onClose();
            onNavigate('checkout');
          }}>Proceed to Checkout</button>
        </div>
      )}
    </div>
    <style dangerouslySetInnerHTML={{
      __html: `
      .cart-drawer-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        backdrop-filter: blur(5px);
        z-index: 2000;
        opacity: 0;
        visibility: hidden;
        transition: var(--transition);
      }
      .cart-drawer-overlay.open {
        opacity: 1;
        visibility: visible;
      }
      .cart-drawer {
        position: absolute;
        top: 0;
        right: -450px;
        width: 100%;
        max-width: 450px;
        height: 100%;
        background: var(--bg-primary);
        box-shadow: -10px 0 30px rgba(0,0,0,0.5);
        transition: 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        display: flex;
        flex-direction: column;
      }
      .cart-drawer.open {
        right: 0;
      }
      .drawer-header {
        padding: 30px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid var(--glass-border);
      }
      .item-count { font-size: 1rem; color: var(--text-dim); }
      .drawer-content {
        flex: 1;
        overflow-y: auto;
        padding: 30px;
      }
      .empty-cart { text-align: center; margin-top: 50px; }
      .empty-cart p { color: var(--text-secondary); margin-bottom: 20px; }
      .cart-item {
        display: flex;
        gap: 20px;
        align-items: center;
        margin-bottom: 15px;
        padding: 15px;
      }
      .item-img { width: 70px; height: 70px; background: var(--bg-tertiary); border-radius: 8px; }
      .item-img img { width: 100%; height: 100%; object-fit: contain; }
      .item-details h4 { font-size: 1rem; margin-bottom: 5px; }
      .remove-btn { color: var(--text-dim); }
      .remove-btn:hover { color: #ff4d4d; }
      .drawer-footer {
        padding: 30px;
        border-top: 1px solid var(--glass-border);
        background: var(--bg-secondary);
      }
      .total {
        display: flex;
        justify-content: space-between;
        font-size: 1.2rem;
        font-weight: 700;
        margin-bottom: 20px;
      }
      .checkout-btn { 
        width: 100%; 
        padding: 20px !important;
        font-size: 1rem !important;
        box-shadow: 0 10px 20px rgba(212, 175, 55, 0.2);
      }
      .checkout-btn:hover {
        background: var(--text-primary) !important;
        color: var(--bg-primary) !important;
        transform: translateY(-3px);
        box-shadow: 0 8px 25px rgba(212, 175, 55, 0.4);
      }
    `}} />
  </div>
);

const SearchOverlay = ({ isOpen, onClose, onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    onSearch(query);
    onClose();
  };

  return (
    <div className={`search-overlay ${isOpen ? 'open' : ''}`}>
      <button className="close-btn" onClick={onClose} aria-label="Close">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
      <div className="search-container container">
        <h2 className="gold-text">Find Your Battery</h2>
        <form className="search-input-wrapper" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Search by iPhone model..."
            autoFocus={isOpen}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="search-submit">Search</button>
        </form>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .search-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: var(--bg-primary);
          z-index: 3000;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translateY(-100%);
          transition: 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .search-overlay.open {
          transform: translateY(0);
        }
        .search-overlay .close-btn {
          position: absolute;
          top: 40px;
          right: 40px;
          color: var(--text-primary);
        }
        .search-container { text-align: center; max-width: 800px; }
        .search-container h2 { font-size: 2.5rem; margin-bottom: 40px; }
        .search-input-wrapper {
          display: flex;
          border-bottom: 2px solid var(--accent-gold);
          padding-bottom: 15px;
        }
        .search-input-wrapper input {
          background: none;
          border: none;
          color: var(--text-primary);
          font-size: 1.8rem;
          flex: 1;
          outline: none;
          font-family: 'Outfit', sans-serif;
        }
        .search-submit {
          color: var(--accent-gold);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          transition: var(--transition);
          background: transparent;
        }
        .search-submit:hover {
          color: var(--text-primary);
          transform: scale(1.1);
        }
      `}} />
    </div>
  );
};

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content fade-in">
          <h4 className="hero-subtitle">Unlimited Life</h4>
          <h1 className="hero-title">Stay <br /><span className="gold-text">Powered</span></h1>
          <p className="hero-desc">
            Premium iPhone replacement batteries designed for maximum capacity and longevity.
            Restore your device to its original peak performance today.
          </p>
          <div className="hero-btns">
            <a href="#collection" className="btn-primary">Shop Batteries</a>
            <a href="#about" className="btn-secondary">Safety First</a>
          </div>
        </div>
        <div className="hero-image-container fade-in">
          <div className="hero-image-bg"></div>
          <img src="/images/hero_battery.png" alt="Premium iPhone Battery" className="hero-image shadow-pop" />
        </div>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 100px;
          position: relative;
          overflow: hidden;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }
        .hero-subtitle {
          color: var(--accent-gold);
          letter-spacing: 5px;
          margin-bottom: 20px;
        }
        .hero-title {
          font-size: 5rem;
          line-height: 1.1;
          margin-bottom: 30px;
        }
        .hero-desc {
          color: var(--text-secondary);
          font-size: 1.2rem;
          max-width: 500px;
          margin-bottom: 40px;
        }
        .hero-btns {
          display: flex;
          gap: 20px;
        }
        .hero-image-container {
          position: relative;
          display: flex;
          justify-content: center;
        }
        .hero-image-bg {
          position: absolute;
          width: 500px;
          height: 500px;
          z-index: -1;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: radial-gradient(circle, var(--accent-gold) 0%, transparent 70%);
          opacity: 0.15;
        }
        .hero-image {
          width: 100%;
          max-width: 500px;
          filter: drop-shadow(0 30px 60px rgba(0,0,0,0.5));
          transition: transform 0.5s ease;
        }
        .hero-image:hover {
          transform: scale(1.05) rotate(2deg);
        }
        @media (max-width: 992px) {
          .hero-grid { grid-template-columns: 1fr; text-align: center; }
          .hero-desc { margin: 0 auto 40px; }
          .hero-btns { justify-content: center; }
          .hero-title { font-size: 3.5rem; }
        }
      `}} />
    </section>
  );
};

const ProductCard = ({ image, title, price, category, onAddToCart, onView }) => (
  <div className="glass-card product-card fade-in" onClick={onView}>
    <div className="product-img-wrapper">
      <img src={image} alt={title} className="product-image" />
      <div className="product-overlay">
        <button className="add-to-cart" onClick={(e) => { e.stopPropagation(); onAddToCart({ image, title, price }); }}>Add to Bag</button>
      </div>
    </div>
    <div className="product-info">
      <span className="product-cat">{category}</span>
      <h3 className="product-name">{title}</h3>
      <p className="product-price">₹{price}</p>
    </div>
    <style dangerouslySetInnerHTML={{
      __html: `
      .product-card {
        padding: 15px;
        cursor: pointer;
      }
      .product-img-wrapper {
        position: relative;
        overflow: hidden;
        border-radius: 12px;
        background: var(--bg-tertiary);
        aspect-ratio: 1;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .product-image {
        width: 100%;
        height: 100%;
        object-fit: contain;
        transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .product-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: var(--transition);
      }
      .product-card:hover .product-overlay {
        opacity: 1;
      }
      .add-to-cart {
        background: var(--text-primary);
        color: var(--bg-primary);
        padding: 12px 25px;
        font-weight: 700;
        text-transform: uppercase;
        font-size: 0.8rem;
        border-radius: 4px;
        transform: translateY(20px);
        transition: var(--transition);
      }
      .product-card:hover .add-to-cart {
        transform: translateY(0);
      }
      .product-info {
        margin-top: 20px;
        text-align: center;
      }
      .product-cat {
        color: var(--accent-gold);
        font-size: 0.7rem;
        text-transform: uppercase;
        letter-spacing: 2px;
        margin-bottom: 8px;
        display: block;
      }
      .product-name {
        font-size: 1.2rem;
        margin-bottom: 10px;
        letter-spacing: 1px;
      }
      .product-price {
        font-weight: 600;
        color: var(--text-secondary);
      }
    `}} />
  </div>
);

const Collection = ({ products, onAddToCart, searchQuery, onClearSearch, onViewProduct }) => {
  const displayProducts = products.map(p => ({
    ...p,
    title: p.name || p.title,
    category: p.category || "Premium Replacement",
    image: p.image || "/images/hero_battery.png"
  }));

  const filteredProducts = displayProducts.filter(p => {
    const titleMatch = (p.title || "").toString().toLowerCase().includes(searchQuery.toLowerCase());
    const catMatch = (p.category || "").toString().toLowerCase().includes(searchQuery.toLowerCase());
    return titleMatch || catMatch;
  });

  return (
    <section id="collection" className="collection section-padding">
      <div className="container">
        <h2 className="section-title">
          {searchQuery ? `Searching for "${searchQuery}"` : <>Premium <span>Replacement</span></>}
        </h2>

        {searchQuery && (
          <div className="search-meta">
            <p>{filteredProducts.length} models found</p>
            <button className="clear-search" onClick={onClearSearch}>View All Batteries</button>
          </div>
        )}

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((p, i) => <ProductCard key={i} {...p} onAddToCart={onAddToCart} onView={() => onViewProduct(p)} />)}
          </div>
        ) : (
          <div className="no-results glass-card">
            <p>No batteries found for that model yet. We are constantly adding more!</p>
            <button className="btn-primary" onClick={onClearSearch}>View All Models</button>
          </div>
        )}
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .section-padding { padding: 100px 0; }
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 30px;
        }
        .search-meta {
          text-align: center;
          margin-bottom: 40px;
          color: var(--text-dim);
        }
        .clear-search {
          color: var(--accent-gold);
          text-decoration: underline;
          margin-top: 10px;
          cursor: pointer;
          background: transparent;
        }
        .no-results {
          text-align: center;
          padding: 60px;
          max-width: 600px;
          margin: 0 auto;
        }
      `}} />
    </section>
  );
};

const About = () => (
  <section id="about" className="section-padding">
    <div className="container">
      <h2 className="section-title">Why <span>Shivraj Power?</span></h2>
      <div className="about-grid">
        <div className="glass-card about-card fade-in">
          <h3>Li-ion Tech</h3>
          <p>Our batteries use Tier-1 Cobalt cells, ensuring minimal degradation and consistent power delivery for over 800 cycles.</p>
        </div>
        <div className="glass-card about-card fade-in">
          <h3>Safety First</h3>
          <p>Equipped with dual IC protection to prevent over-charging, over-heating, and short circuits. Certified for global standards.</p>
        </div>
        <div className="glass-card about-card fade-in">
          <h3>Guarantee</h3>
          <p>Every battery undergoes a 12-point quality check and comes with a 12-month performance warranty.</p>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }
        .about-card h3 {
          color: var(--accent-gold);
          margin-bottom: 15px;
          font-size: 1.5rem;
        }
        .about-card p {
          color: var(--text-secondary);
        }
      `}} />
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="section-padding">
    <div className="container">
      <h2 className="section-title">Technical <span>Support</span></h2>
      <div className="contact-container glass-card fade-in">
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Email Address" />
          </div>
          <input type="text" placeholder="iPhone Model / Issue" />
          <textarea placeholder="How can we help with your battery replacement?"></textarea>
          <button className="btn-primary">Request Consultation</button>
        </form>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .contact-container {
          max-width: 800px;
          margin: 0 auto;
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .form-group {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .contact-form input, .contact-form textarea {
          background: var(--bg-tertiary);
          border: 1px solid var(--glass-border);
          padding: 15px;
          color: var(--text-primary);
          border-radius: 5px;
          outline: none;
        }
        .contact-form textarea {
          height: 150px;
          resize: none;
        }
        .contact-form input:focus, .contact-form textarea:focus {
          border-color: var(--accent-gold);
        }
        @media (max-width: 600px) {
          .form-group { grid-template-columns: 1fr; }
        }
      `}} />
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer section-padding">
    <div className="container footer-grid">
      <div className="footer-brand">
        <div className="logo gold-text">SHIVRAJ POWER</div>
        <p>Providing the backbone of mobile reliability since 2026. Empowering your devices with premium energy solutions.</p>
      </div>
      <div className="footer-links">
        <h4>Navigation</h4>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#collection">Batteries</a></li>
          <li><a href="#about">Our Story</a></li>
          <li><a href="#contact">Support</a></li>
        </ul>
      </div>
      <div className="footer-newsletter">
        <h4>Newsletter</h4>
        <p>Subscribe for battery care tips and new model alerts.</p>
        <div className="newsletter-box">
          <input type="email" placeholder="Your email address" />
          <button onClick={() => {
            alert('Thank you for joining our newsletter!');
          }}>Join</button>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .footer {
          background: var(--bg-secondary);
          padding: 80px 0 30px;
          border-top: 1px solid var(--glass-border);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 2fr;
          gap: 60px;
          margin-bottom: 60px;
        }
        .footer-brand p {
          margin-top: 20px;
          color: var(--text-secondary);
          max-width: 300px;
        }
        .footer-links h4, .footer-newsletter h4 {
          margin-bottom: 25px;
          font-size: 0.9rem;
        }
        .footer-links ul li {
          margin-bottom: 12px;
        }
        .footer-links ul a {
          color: var(--text-dim);
        }
        .footer-links ul a:hover {
          color: var(--accent-gold);
          padding-left: 5px;
        }
        .footer-newsletter p {
          color: var(--text-dim);
          margin-bottom: 20px;
        }
        .newsletter-box {
          display: flex;
          border-bottom: 1px solid var(--glass-border);
          padding-bottom: 10px;
        }
        .newsletter-box input {
          background: none;
          border: none;
          color: var(--text-primary);
          flex: 1;
          outline: none;
        }
        .newsletter-box button {
          color: var(--accent-gold);
          font-weight: 700;
          text-transform: uppercase;
          font-size: 0.8rem;
          transition: var(--transition);
          background: transparent;
        }
        .newsletter-box button:hover {
          color: var(--text-primary);
          transform: translateX(5px);
        }
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr; gap: 40px; }
        }
      `}} />
    </div>
  </footer>
);

const LoginPage = ({ onNavigate, onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email);
  };

  return (
    <div className="auth-page">
      <div className="auth-card glass-card fade-in">
        <h2 className="gold-text">Login</h2>
        <p className="auth-subtitle">Welcome back to Shivraj Power</p>
        <form onSubmit={handleSubmit}>
          <div className="auth-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="auth-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary auth-btn">Access Dashboard</button>
        </form>
        <div className="auth-footer">
          <button onClick={() => onNavigate('home')} className="back-link" style={{ background: 'transparent' }}>← Back to Store</button>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          position: relative;
          z-index: 10;
        }
        .auth-card {
          width: 100%;
          max-width: 450px;
          text-align: center;
        }
        .auth-subtitle {
          color: var(--text-secondary);
          margin-bottom: 30px;
          font-size: 0.9rem;
        }
        .auth-group {
          text-align: left;
          margin-bottom: 20px;
        }
        .auth-group label {
          display: block;
          font-size: 0.8rem;
          margin-bottom: 8px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .auth-group input {
          width: 100%;
          background: var(--bg-tertiary);
          border: 1px solid var(--glass-border);
          padding: 15px;
          color: var(--text-primary);
          border-radius: 8px;
          outline: none;
          transition: var(--transition);
        }
        .auth-group input:focus {
          border-color: var(--accent-gold);
        }
        .auth-btn {
          width: 100%;
          margin-top: 10px;
          padding: 18px !important;
        }
        .auth-footer {
          margin-top: 30px;
          font-size: 0.9rem;
          color: var(--text-dim);
        }
        .auth-footer p { margin-bottom: 15px; }
        .back-link {
          margin-top: 10px;
          color: var(--text-dim);
          font-size: 0.8rem;
        }
        .back-link:hover { color: var(--text-primary); }
      `}} />
    </div>
  );
};



const ScannerTab = ({ onAddToCart }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState('idle'); // idle, scanning, success, failed
  const [scannedResult, setScannedResult] = useState(null);
  const videoRef = React.useRef(null);
  const [hasCamera, setHasCamera] = useState(false);

  const startScan = async () => {
    const batteryProducts = [
      "iPhone 13 Pro Max Battery",
      "iPhone 12 / 12 Pro Battery",
      "iPhone 11 High Capacity Battery",
      "iPhone XS Max Replacement Battery",
      "iPhone SE (2022) Battery Pack"
    ];

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setHasCamera(true);
      }
      setIsScanning(true);
      setScanStatus('scanning');
      setScannedResult(null);

      // Simulate scan process
      setTimeout(() => {
        const isSuccessful = Math.random() > 0.3; // 70% chance of success
        if (isSuccessful) {
          const randomProduct = batteryProducts[Math.floor(Math.random() * batteryProducts.length)];
          setScannedResult(randomProduct);
          setScanStatus('success');
        } else {
          setScanStatus('failed');
        }
        stopCamera(stream);
      }, 4000);
    } catch (err) {
      console.error("Camera error:", err);
      alert("Please allow camera access to use the scanner.");
    }
  };

  const stopCamera = (stream) => {
    setIsScanning(false);
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setHasCamera(false);
  };

  return (
    <div className="tab-content fade-in">
      <section className="glass-card settings-section">
        <h3>Barcode & QR Scanner</h3>
        <p style={{ color: 'var(--text-dim)', marginBottom: '25px', fontSize: '0.9rem' }}>
          Scan battery authenticity codes to verify your product.
        </p>

        <div className="scanner-container">
          <div className={`viewfinder ${isScanning ? 'scanning' : ''} ${scanStatus === 'failed' ? 'error' : ''}`}>
            {isScanning && <div className="scan-line"></div>}

            <video
              ref={videoRef}
              autoPlay
              playsInline
              className={`camera-feed ${hasCamera ? 'visible' : ''}`}
            ></video>

            <div className="viewfinder-corners">
              <div className="corner tl"></div>
              <div className="corner tr"></div>
              <div className="corner bl"></div>
              <div className="corner br"></div>
            </div>

            {scanStatus === 'idle' && (
              <div className="scan-placeholder">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
                <span>Ready to Scan</span>
              </div>
            )}

            {scanStatus === 'failed' && (
              <div className="scan-feedback failed fade-in">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#FF4D4D" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
                <h4>Not Scanned</h4>
                <p>No valid barcode detected. Please try again.</p>
                <button className="btn-secondary" onClick={() => setScanStatus('idle')} style={{ marginTop: '15px', padding: '8px 15px', fontSize: '0.8rem' }}>Retry</button>
              </div>
            )}

            {scanStatus === 'success' && (
              <div className="scan-feedback success fade-in">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <h4>Authentic Product Identified</h4>

                <p className="gold-text" style={{ fontWeight: '700', fontSize: '1.1rem', margin: '15px 0 5px 0' }}>{scannedResult}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '20px' }}>Serial Verified: #SP-{Math.floor(Math.random() * 9000 + 1000)}-Z</p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="btn-primary" onClick={() => onAddToCart({ title: scannedResult, price: "3,800", image: "/images/hero_battery.png" })} style={{ padding: '8px 20px', fontSize: '0.8rem' }}>Add to Bag</button>
                  <button className="btn-secondary" onClick={() => setScanStatus('idle')} style={{ padding: '8px 15px', fontSize: '0.8rem' }}>Scan Another</button>
                </div>
              </div>
            )}
          </div>

          <div className="scanner-actions">
            <button className="btn-primary" onClick={startScan} disabled={isScanning}>
              {isScanning ? 'Scanning...' : 'Open Camera & Scan'}
            </button>
          </div>
        </div>
      </section>
      <style dangerouslySetInnerHTML={{
        __html: `
        .scanner-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 30px;
        }
        .viewfinder {
          width: 100%;
          max-width: 400px;
          aspect-ratio: 1;
          background: #000;
          border-radius: 20px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--glass-border);
          transition: border-color 0.3s;
        }
        .viewfinder.error { border-color: #FF4D4D; }
        
        .camera-feed {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transition: opacity 0.5s;
        }
        .camera-feed.visible { opacity: 0.6; }
        
        .viewfinder-corners .corner {
          position: absolute;
          width: 30px;
          height: 30px;
          border-color: var(--accent-gold);
          border-style: solid;
          border-width: 0;
          z-index: 5;
        }
        .tl { top: 20px; left: 20px; border-top-width: 4px; border-left-width: 4px; border-top-left-radius: 10px; }
        .tr { top: 20px; right: 20px; border-top-width: 4px; border-right-width: 4px; border-top-right-radius: 10px; }
        .bl { bottom: 20px; left: 20px; border-bottom-width: 4px; border-left-width: 4px; border-bottom-left-radius: 10px; }
        .br { bottom: 20px; right: 20px; border-bottom-width: 4px; border-right-width: 4px; border-bottom-right-radius: 10px; }
        
        .scan-line {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--accent-gold);
          box-shadow: 0 0 15px var(--accent-gold);
          z-index: 10;
          animation: scan 2s linear infinite;
        }
        @keyframes scan {
          0% { top: 10%; }
          50% { top: 90%; }
          100% { top: 10%; }
        }
        
        .scan-placeholder {
          text-align: center;
          color: var(--text-dim);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
          z-index: 2;
        }
        .scan-feedback {
          text-align: center;
          z-index: 15;
          background: rgba(0,0,0,0.85);
          padding: 30px;
          border-radius: 20px;
          width: 85%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
        .scan-feedback h4 { margin: 0; }
        .scan-feedback p { font-size: 0.9rem; margin: 0; color: var(--text-dim); }
        
        .scan-feedback .btn-secondary {
          color: #ffffffff !important;
          border-color: rgba(255,255,255,0.3) !important;
        }
        .scan-feedback .btn-secondary:hover {
          background: rgba(255,255,255,0.1);
          border-color: var(--accent-gold) !important;
          color: var(--accent-gold) !important;
        }
        
        .scanner-actions {
          display: flex;
          gap: 20px;
          width: 100%;
          justify-content: center;
        }
        .scanned-barcode-visual {
          display: flex;
          gap: 2px;
          height: 30px;
          margin: 10px 0;
          padding: 5px;
          background: #fff;
          border-radius: 4px;
        }
        .barcode-line {
          height: 100%;
          background: #000;
        }
      `}} />
    </div>
  );
};

const SecurityTab = ({ isEnabled, onToggle }) => {
  return (
    <div className="tab-content fade-in">
      <section className="glass-card settings-section">
        <h3>Security Settings</h3>
        <div className="form-group" style={{ marginBottom: '20px' }}>
          <label>Current Password</label>
          <input type="password" placeholder="••••••••" />
        </div>
        <div className="form-group" style={{ marginBottom: '20px' }}>
          <label>New Password</label>
          <input type="password" placeholder="••••••••" />
        </div>
        <div className="form-group">
          <label>Confirm New Password</label>
          <input type="password" placeholder="••••••••" />
        </div>
        <button className="btn-primary" style={{ marginTop: '20px' }}>Update Password</button>
      </section>
      <section className="glass-card settings-section">
        <h3>Two-Factor Authentication</h3>
        <div className="preference-item">
          <div className="pref-info">
            <h4>2FA Security</h4>
            <p>Add an extra layer of security to your account</p>
          </div>
          <button
            className={`toggle-switch ${isEnabled ? 'active' : ''}`}
            onClick={onToggle}
            aria-label="Toggle 2FA"
          ></button>
        </div>
      </section>
    </div>
  );
};

const NotificationTab = ({ prefs, onToggle }) => {
  return (
    <div className="tab-content fade-in">
      <section className="glass-card settings-section">
        <h3>Notification Preferences</h3>
        <div className="preference-item">
          <div className="pref-info">
            <h4>Order Updates</h4>
            <p>Receive SMS and Email about your battery shipment</p>
          </div>
          <button
            className={`toggle-switch ${prefs.orders ? 'active' : ''}`}
            onClick={() => onToggle('orders')}
            aria-label="Toggle Order Updates"
          ></button>
        </div>
        <div className="preference-item">
          <div className="pref-info">
            <h4>Promotional Offers</h4>
            <p>Be the first to know about discounts and new models</p>
          </div>
          <button
            className={`toggle-switch ${prefs.promo ? 'active' : ''}`}
            onClick={() => onToggle('promo')}
            aria-label="Toggle Promotional Offers"
          ></button>
        </div>
        <div className="preference-item">
          <div className="pref-info">
            <h4>Security Alerts</h4>
            <p>Get notified about new logins and account changes</p>
          </div>
          <button
            className={`toggle-switch ${prefs.security ? 'active' : ''}`}
            onClick={() => onToggle('security')}
            aria-label="Toggle Security Alerts"
          ></button>
        </div>
      </section>
    </div>
  );
};

const SettingsPage = ({ onNavigate, theme, onThemeToggle, orders, user, notificationPrefs, onToggleNotification, is2FAEnabled, onToggle2FA, onAddToCart }) => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="settings-page">
      <div className="container">
        <div className="settings-header">
          <h1 className="gold-text">Account Settings</h1>
          <button onClick={() => onNavigate('home')} className="back-btn" style={{ background: 'transparent' }}>← Return to Store</button>
        </div>

        <div className="settings-grid">
          <div className="settings-sidebar glass-card">
            <div className="user-profile">
              <div className="profile-avatar">{user.name.charAt(0).toUpperCase()}</div>
              <div className="user-info">
                <h3>{user.name}</h3>
                <p>{user.email}</p>
              </div>
            </div>
            <nav className="settings-nav">
              <button
                className={activeTab === 'profile' ? 'active' : ''}
                onClick={() => setActiveTab('profile')}
              >
                Profile
              </button>
              <button
                className={activeTab === 'security' ? 'active' : ''}
                onClick={() => setActiveTab('security')}
              >
                Security
              </button>
              <button
                className={activeTab === 'notifications' ? 'active' : ''}
                onClick={() => setActiveTab('notifications')}
              >
                Notifications
              </button>
              <button
                className={activeTab === 'scanner' ? 'active' : ''}
                onClick={() => setActiveTab('scanner')}
              >
                Scanner
              </button>
              <button
                className={activeTab === 'orders' ? 'active' : ''}
                onClick={() => setActiveTab('orders')}
              >
                Orders
              </button>
            </nav>
          </div>

          <div className="settings-content">
            {activeTab === 'profile' && (
              <div className="tab-content fade-in">
                <section className="glass-card settings-section">
                  <h3>Profile Information</h3>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input type="text" defaultValue={user.name} />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input type="email" defaultValue={user.email} />
                    </div>
                  </div>
                  <button className="btn-primary" style={{ marginTop: '20px' }}>Update Profile</button>
                </section>

                <section className="glass-card settings-section">
                  <h3>Preferences</h3>
                  <div className="preference-item">
                    <div className="pref-info">
                      <h4>Theme Mode</h4>
                      <p>Switch between light and dark visual aesthetics</p>
                    </div>
                    <button className="theme-toggle-btn" onClick={onThemeToggle} style={{ background: 'transparent' }}>
                      {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
                    </button>
                  </div>
                </section>
              </div>
            )}

            {activeTab === 'security' && (
              <SecurityTab
                isEnabled={is2FAEnabled}
                onToggle={onToggle2FA}
              />
            )}

            {activeTab === 'notifications' && (
              <NotificationTab
                prefs={notificationPrefs}
                onToggle={onToggleNotification}
              />
            )}

            {activeTab === 'scanner' && (
              <ScannerTab onAddToCart={onAddToCart} />
            )}

            {activeTab === 'orders' && (
              <div className="tab-content fade-in">
                <section className="glass-card settings-section">
                  <h3>Order History</h3>
                  {orders && orders.length > 0 ? (
                    <div className="orders-list">
                      {orders.map((order, i) => (
                        <div key={i} className="order-item glass-card">
                          <div className="order-header">
                            <div>
                              <span className="order-id">{order.id}</span>
                              <span className="order-date">{order.date}</span>
                            </div>
                            <span className="order-status">{order.status}</span>
                          </div>
                          <div className="order-items-preview">
                            {order.items.map((item, j) => (
                              <div key={j} className="order-preview-item">
                                <span>{item.title}</span>
                                <span>₹{item.price}</span>
                              </div>
                            ))}
                          </div>
                          <div className="order-footer">
                            <span>Total Amount</span>
                            <span className="gold-text">₹{order.total.toLocaleString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-dim)', marginBottom: '20px' }}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                      <h4>No orders yet</h4>
                      <p>Your premium battery purchases will appear here.</p>
                      <button className="btn-primary" style={{ marginTop: '20px' }} onClick={() => onNavigate('home')}>Shop Now</button>
                    </div>
                  )}
                </section>
              </div>
            )}
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .settings-page {
          padding-top: 150px;
          min-height: 100vh;
          padding-bottom: 50px;
        }
        .settings-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }
        .back-btn {
          color: var(--text-secondary);
          font-weight: 500;
        }
        .back-btn:hover { color: var(--accent-gold); }
        
        .settings-grid {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 30px;
        }
        
        .user-profile {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 30px;
          padding-bottom: 30px;
          border-bottom: 1px solid var(--glass-border);
        }
        .profile-avatar {
          width: 50px;
          height: 50px;
          background: var(--accent-gold);
          color: #000;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.5rem;
        }
        .user-info h3 { font-size: 1rem; margin-bottom: 5px; }
        .user-info p { font-size: 0.8rem; color: var(--text-dim); }
        
        .settings-nav {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .settings-nav button {
          text-align: left;
          padding: 12px 20px;
          border-radius: 8px;
          color: var(--text-secondary);
          font-weight: 500;
          transition: var(--transition);
          background: transparent;
        }
        .settings-nav button:hover, .settings-nav button.active {
          background: var(--glass);
          color: var(--accent-gold);
          padding-left: 25px;
        }
        
        .settings-section {
          margin-bottom: 30px;
        }
        .settings-section h3 { margin-bottom: 25px; font-size: 1.2rem; }
        
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .form-group label {
          display: block;
          font-size: 0.8rem;
          color: var(--text-dim);
          margin-bottom: 10px;
          text-transform: uppercase;
        }
        .form-group input {
          width: 100%;
          background: var(--bg-tertiary);
          border: 1px solid var(--glass-border);
          padding: 15px;
          color: var(--text-primary);
          border-radius: 8px;
          outline: none;
        }

        .preference-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 0;
          border-bottom: 1px solid var(--glass-border);
        }
        .preference-item:last-child { border-bottom: none; }
        .pref-info h4 { font-size: 1rem; margin-bottom: 5px; }
        .pref-info p { font-size: 0.8rem; color: var(--text-dim); }
        
        .theme-toggle-btn {
          padding: 10px 20px;
          background: var(--glass);
          border: 1px solid var(--glass-border);
          border-radius: 6px;
          color: var(--text-primary);
          font-weight: 600;
        }
        
        .toggle-switch {
          width: 50px;
          height: 26px;
          background: var(--bg-tertiary);
          border-radius: 13px;
          position: relative;
          cursor: pointer;
        }
        .toggle-switch::after {
          content: '';
          position: absolute;
          top: 3px;
          left: 3px;
          width: 20px;
          height: 20px;
          background: var(--text-dim);
          border-radius: 50%;
          transition: 0.3s;
        }
        .toggle-switch.active { background: var(--accent-gold); }
        .toggle-switch.active::after {
          left: 27px;
          background: #000;
        }

        .empty-state {
          text-align: center;
          padding: 60px 20px;
        }
        .empty-state h4 { margin-bottom: 10px; }
        .empty-state p { color: var(--text-dim); }

        .orders-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .order-item {
          padding: 20px !important;
          background: var(--bg-tertiary) !important;
        }
        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          padding-bottom: 15px;
          border-bottom: 1px solid var(--glass-border);
        }
        .order-id { font-weight: 700; color: var(--accent-gold); margin-right: 15px; }
        .order-date { font-size: 0.85rem; color: var(--text-dim); }
        .order-status {
          font-size: 0.75rem;
          text-transform: uppercase;
          padding: 4px 10px;
          background: var(--glass);
          border: 1px solid var(--accent-gold);
          color: var(--accent-gold);
          border-radius: 4px;
        }
        .order-items-preview {
          margin-bottom: 15px;
        }
        .order-preview-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          margin-bottom: 8px;
          color: var(--text-secondary);
        }
        .order-footer {
          display: flex;
          justify-content: space-between;
          font-weight: 600;
          font-size: 1rem;
        }

        @media (max-width: 768px) {
          .settings-grid { grid-template-columns: 1fr; }
          .form-grid { grid-template-columns: 1fr; }
        }
      `}} />
    </div>
  );
};

const CheckoutPage = ({ items, onNavigate, onPlaceOrder }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });

  const subtotal = items.reduce((sum, item) => sum + parseInt(item.price.toString().replace(',', '')), 0);
  const shipping = 150;
  const total = subtotal + shipping;

  const handleInputChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleComplete = () => {
    if (!formData.firstName || !formData.address || !formData.city || !formData.phone) {
      alert("Please fill in all required shipping details, including your phone number.");
      return;
    }
    const fullAddress = `${formData.address}, ${formData.city} - ${formData.pincode}`;
    onPlaceOrder({
      name: `${formData.firstName} ${formData.lastName}`,
      phone: formData.phone,
      address: fullAddress
    });
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="gold-text section-title">Checkout</h1>
        <div className="checkout-grid">
          <div className="checkout-form">
            <section className="glass-card checkout-section">
              <h3>1. Shipping Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange(e, 'firstName')}
                  />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange(e, 'lastName')}
                  />
                </div>
                <div className="form-group full-width">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => handleInputChange(e, 'phone')}
                  />
                </div>
                <div className="form-group full-width">
                  <label>Street Address</label>
                  <input
                    type="text"
                    placeholder="123 Luxury Lane"
                    value={formData.address}
                    onChange={(e) => handleInputChange(e, 'address')}
                  />
                </div>
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    placeholder="Mumbai"
                    value={formData.city}
                    onChange={(e) => handleInputChange(e, 'city')}
                  />
                </div>
                <div className="form-group">
                  <label>Pincode</label>
                  <input
                    type="text"
                    placeholder="400001"
                    value={formData.pincode}
                    onChange={(e) => handleInputChange(e, 'pincode')}
                  />
                </div>
              </div>
            </section>

            <section className="glass-card checkout-section">
              <h3>2. Payment Method</h3>
              <div className="payment-options">
                <div className="payment-option active">
                  <div className="payment-dot"></div>
                  <span>Cash on Delivery</span>
                </div>
              </div>
            </section>
          </div>

          <div className="order-summary">
            <div className="glass-card sticky-summary">
              <h3>Order Summary</h3>
              <ul className="summary-items">
                {items.map((item, i) => (
                  <li key={i}>
                    <span>{item.title}</span>
                    <span>₹{item.price}</span>
                  </li>
                ))}
              </ul>
              <div className="summary-details">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>₹{shipping}</span>
                </div>
                <div className="summary-row total-row">
                  <span>Total</span>
                  <span className="gold-text">₹{total.toLocaleString()}</span>
                </div>
              </div>
              <button className="btn-primary place-order-btn" onClick={handleComplete}>
                Complete Purchase
              </button>
              <button onClick={() => onNavigate('home')} className="back-link" style={{ background: 'transparent' }}>
                ← Edit Bag
              </button>
            </div>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .checkout-page {
          padding-top: 120px;
          padding-bottom: 80px;
          min-height: 100vh;
        }
        .checkout-grid {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 40px;
          align-items: flex-start;
        }
        .checkout-section {
          margin-bottom: 30px;
        }
        .checkout-section h3 {
          font-size: 1.1rem;
          margin-bottom: 25px;
          color: var(--accent-gold);
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .full-width { grid-column: span 2; }
        
        .payment-options {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .payment-option {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px;
          background: var(--bg-tertiary);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          cursor: pointer;
          transition: var(--transition);
        }
        .payment-option.active {
          border-color: var(--accent-gold);
          background: var(--glass);
        }
        .payment-dot {
          width: 12px;
          height: 12px;
          border: 2px solid var(--text-dim);
          border-radius: 50%;
        }
        .payment-option.active .payment-dot {
          background: var(--accent-gold);
          border-color: var(--accent-gold);
        }
        
        .sticky-summary {
          position: sticky;
          top: 120px;
        }
        .summary-items {
          margin-bottom: 25px;
          padding-bottom: 25px;
          border-bottom: 1px solid var(--glass-border);
        }
        .summary-items li {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          margin-bottom: 12px;
          color: var(--text-secondary);
        }
        .summary-details {
          margin-bottom: 30px;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          font-size: 0.95rem;
        }
        .total-row {
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid var(--glass-border);
          font-weight: 700;
          font-size: 1.2rem;
        }
        .place-order-btn {
          width: 100%;
          padding: 20px !important;
          margin-bottom: 15px;
        }
        .back-link {
          display: block;
          text-align: center;
          color: var(--text-dim);
          font-size: 0.85rem;
        }

        @media (max-width: 900px) {
          .checkout-grid {
            grid-template-columns: 1fr;
          }
          .sticky-summary {
            position: static;
          }
          .checkout-page {
            padding-top: 100px;
          }
          .form-grid {
            grid-template-columns: 1fr;
          }
          .full-width { grid-column: auto; }
        }
      `}} />
    </div>
  );
};

function App() {
  const API_URL = `http://${window.location.hostname}:5000`;
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/orders`)
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoaded(true);
      });
    const interval = setInterval(() => {
      fetch(`${API_URL}/orders`).then(res => res.json()).then(data => setOrders(data));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : { name: 'Shivraj Admin', email: 'shivraj@power.com' };
  });

  const [notificationPrefs, setNotificationPrefs] = useState(() => {
    const saved = localStorage.getItem('notificationPrefs');
    return saved ? JSON.parse(saved) : { orders: true, promo: false, security: true };
  });

  const [is2FAEnabled, setIs2FAEnabled] = useState(() => {
    const saved = localStorage.getItem('is2FAEnabled');
    return saved ? JSON.parse(saved) : false;
  });

  const [inventoryItems, setInventoryItems] = useState([]);
  const [invLoaded, setInvLoaded] = useState(false);
  useEffect(() => {
    fetch(`${API_URL}/inventory`)
      .then(res => res.json())
      .then(data => {
        setInventoryItems(data);
        setInvLoaded(true);
      });
  }, []);

  const [currentPage, setCurrentPage] = useState('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notification, setNotification] = useState("");
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    if (loaded && orders.length >= 0) {
      fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orders)
      });
    }
  }, [orders, loaded]);

  useEffect(() => {
    if (invLoaded && inventoryItems.length >= 0) {
      fetch(`${API_URL}/inventory`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inventoryItems)
      });
    }
  }, [inventoryItems, invLoaded]);

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/login') setCurrentPage('login');
    else if (path === '/settings') setCurrentPage('settings');
    else if (path === '/checkout') setCurrentPage('checkout');
    else if (path === '/product') setCurrentPage('product');
    else setCurrentPage('home');

    const handlePopState = () => {
      const p = window.location.pathname;
      if (p === '/login') setCurrentPage('login');
      else if (p === '/settings') setCurrentPage('settings');
      else if (p === '/checkout') setCurrentPage('checkout');
      else if (p === '/product') setCurrentPage('product');
      else setCurrentPage('home');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (page) => {
    setCurrentPage(page);
    const url = page === 'home' ? '/' : `/${page}`;
    window.history.pushState({}, '', url);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    document.body.className = `${theme}-theme`;
  }, [theme]);

  const handleAddToCart = (product) => {
    setCartItems(prev => [...prev, product]);
    setNotification(`${product.title} added to bag!`);
    setTimeout(() => setNotification(""), 3000);
  };

  const handleRemoveFromCart = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query) {
      setTimeout(() => {
        document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-container">
      {notification && (
        <div className="notification glass fade-in">
          {notification}
        </div>
      )}
      <Navbar
        cartCount={cartItems.length}
        onCartClick={() => setIsCartOpen(true)}
        onSearchClick={() => setIsSearchOpen(true)}
        theme={theme}
        onThemeToggle={toggleTheme}
        onNavigate={navigate}
      />
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onRemove={handleRemoveFromCart}
        onNavigate={navigate}
      />
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSearch={handleSearch}
      />
      {currentPage === 'home' ? (
        <>
          <Hero />
          <div className="theme-background-layer"></div>
          <Collection
            products={inventoryItems}
            onAddToCart={handleAddToCart}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery("")}
            onViewProduct={(product) => {
              setSelectedProduct(product);
              navigate('product');
            }}
          />
          <About />
          <Contact />
          <Footer />
        </>
      ) : currentPage === 'product' && selectedProduct ? (
        <ProductPage
          product={selectedProduct}
          onBack={() => navigate('home')}
          onAddToCart={handleAddToCart}
          onNavigate={navigate}
        />
      ) : currentPage === 'checkout' ? (
        <CheckoutPage
          items={cartItems}
          onNavigate={navigate}
          onPlaceOrder={(shippingData) => {
            const newOrder = {
              id: `#SP-${Math.floor(Math.random() * 10000)}`,
              date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
              items: [...cartItems],
              customer: shippingData.name,
              phone: shippingData.phone,
              address: shippingData.address,
              total: cartItems.reduce((sum, item) => sum + parseInt(item.price.toString().replace(',', '')), 0) + 150,
              status: 'Processing'
            };
            setOrders(prev => [newOrder, ...prev]);
            setNotification("Order placed successfully! Thank you for choosing Shivraj Power.");
            setCartItems([]);
            navigate('settings');
          }}
        />
      ) : currentPage === 'settings' ? (
        <SettingsPage
          onNavigate={navigate}
          theme={theme}
          onThemeToggle={toggleTheme}
          orders={orders}
          user={user}
          notificationPrefs={notificationPrefs}
          onToggleNotification={(key) => setNotificationPrefs(prev => ({ ...prev, [key]: !prev[key] }))}
          is2FAEnabled={is2FAEnabled}
          onToggle2FA={() => setIs2FAEnabled(!is2FAEnabled)}
          onAddToCart={handleAddToCart}
        />
      ) : currentPage === 'login' ? (
        <LoginPage
          onNavigate={navigate}
          onLogin={(email) => {
            setUser({ name: email.split('@')[0], email: email });
            setNotification(`Logged in as ${email}`);
            navigate('home');
          }}
        />
      ) : (
        <div className="auth-page">
          <div className="auth-card glass-card fade-in">
            <h2 className="gold-text">Restricted Access</h2>
            <p className="auth-subtitle">Signup is currently disabled. Please contact the administrator.</p>
            <button onClick={() => navigate('home')} className="btn-primary">Return to Store</button>
          </div>
        </div>
      )}
      <style dangerouslySetInnerHTML={{
        __html: `
        .app-container {
          position: relative;
          z-index: 1;
        }
        
        body.light-theme {
          background-color: #ffffff !important;
          color: #050505 !important;
        }
        
        body.dark-theme {
          background-color: #050505 !important;
          color: #ffffff !important;
        }

        section {
          background-color: transparent !important;
        }

        .notification {
          position: fixed;
          bottom: 30px;
          right: 30px;
          padding: 15px 30px;
          z-index: 4000;
          color: var(--accent-gold);
          border: 1px solid var(--accent-gold);
          background: var(--bg-primary);
          backdrop-filter: blur(10px);
          font-weight: 600;
          border-radius: 5px;
        }

        .section-padding {
          padding: 100px 0;
        }

        .btn-primary {
          background: var(--accent-gold);
          color: #000 !important;
          padding: 15px 30px;
          border-radius: 8px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
          box-shadow: 0 4px 15px rgba(212, 175, 55, 0.2);
          border: none;
        }

        .btn-primary:hover {
          background: var(--text-primary);
          color: var(--bg-primary) !important;
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(212, 175, 55, 0.4);
        }

        .btn-secondary {
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
          padding: 15px 30px;
          border-radius: 8px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
          background: transparent;
        }

        .btn-secondary:hover {
          background: var(--glass);
          border-color: var(--accent-gold);
          color: var(--accent-gold);
          transform: translateY(-3px);
        }
      `}} />
    </div>
  );
}

export default App;
