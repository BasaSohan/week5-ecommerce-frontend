import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectAllProducts } from '../store/productSlice';
import ProductCard from '../components/ProductCard/ProductCard';
import './Home.css';

const CATEGORIES = [
  { name: 'Electronics', icon: '⚡', color: '#3b82f6' },
  { name: 'Accessories', icon: '⌚', color: '#f59e0b' },
  { name: 'Clothing', icon: '👕', color: '#10b981' },
  { name: 'Sports', icon: '🏃', color: '#ef4444' },
  { name: 'Home', icon: '🏡', color: '#8b5cf6' },
];

const Home = () => {
  const products = useSelector(selectAllProducts);
  const featured = products.filter((p) => p.isFeatured);
  const bestsellers = products
    .slice()
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 4);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="container hero__content">
          <span className="hero__tag">New Season Arrivals</span>
          <h1 className="hero__title">
            Discover<br />
            <span className="hero__title-accent">Premium</span><br />
            Products
          </h1>
          <p className="hero__subtitle">
            Curated selection of luxury electronics, accessories, and lifestyle essentials.
          </p>
          <div className="hero__actions">
            <Link to="/products" className="hero__cta-primary">
              Shop Now
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link to="/products?badge=New" className="hero__cta-secondary">
              New Arrivals
            </Link>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <strong>12K+</strong><span>Products</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <strong>98%</strong><span>Satisfaction</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <strong>Free</strong><span>Returns</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Shop by Category</h2>
            <Link to="/products" className="section__link">View all →</Link>
          </div>
          <div className="categories-grid">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/products?category=${cat.category || cat.name}`}
                className="category-card"
                style={{ '--cat-color': cat.color }}
              >
                <span className="category-card__icon">{cat.icon}</span>
                <span className="category-card__name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Featured Products</h2>
            <Link to="/products" className="section__link">View all →</Link>
          </div>
          <div className="products-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-banner">
        <div className="container">
          <div className="promo-banner__inner">
            <div className="promo-banner__content">
              <span className="promo-banner__label">Limited Time Offer</span>
              <h2 className="promo-banner__title">Free Shipping on Orders Over $100</h2>
              <p>Use code <strong>LUXE2024</strong> for an extra 10% off your first order.</p>
              <Link to="/products" className="promo-banner__btn">Shop the Sale</Link>
            </div>
            <div className="promo-banner__decoration">
              <div className="promo-banner__circle promo-banner__circle--1" />
              <div className="promo-banner__circle promo-banner__circle--2" />
              <span className="promo-banner__emoji">🎁</span>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Best Sellers</h2>
            <Link to="/products?sort=popularity" className="section__link">View all →</Link>
          </div>
          <div className="products-grid">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-grid">
            {[
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $100' },
              { icon: '🔒', title: 'Secure Payment', desc: '256-bit SSL encryption' },
              { icon: '↩️', title: 'Easy Returns', desc: '30-day return policy' },
              { icon: '⭐', title: 'Premium Quality', desc: 'Curated product selection' },
            ].map((item) => (
              <div key={item.title} className="trust-item">
                <span className="trust-item__icon">{item.icon}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
