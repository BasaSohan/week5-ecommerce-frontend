import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectProductById, toggleWishlist, selectWishlist } from '../store/productSlice';
import { addToCart, openCart } from '../store/cartSlice';
import { formatPrice, formatDiscount, getStarArray } from '../utils';
import ProductCard from '../components/ProductCard/ProductCard';
import { selectAllProducts } from '../store/productSlice';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector(selectProductById(id));
  const wishlist = useSelector(selectWishlist);
  const allProducts = useSelector(selectAllProducts);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedMsg, setAddedMsg] = useState(false);

  if (!product) {
    return (
      <div className="product-detail-not-found">
        <h2>Product not found</h2>
        <Link to="/products">← Back to Products</Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const discount = formatDiscount(product.originalPrice, product.price);
  const stars = getStarArray(product.rating);
  const related = allProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) dispatch(addToCart(product));
    setAddedMsg(true);
    setTimeout(() => setAddedMsg(false), 2000);
    dispatch(openCart());
  };

  return (
    <div className="product-detail">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to="/products">Products</Link>
          <span>›</span>
          <Link to={`/products?category=${product.category}`}>{product.category}</Link>
          <span>›</span>
          <span className="breadcrumb__current">{product.name}</span>
        </nav>

        {/* Main Content */}
        <div className="product-detail__main">
          {/* Images */}
          <div className="product-detail__gallery">
            <div className="product-detail__thumbnails">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`product-detail__thumb ${i === selectedImage ? 'active' : ''}`}
                  onClick={() => setSelectedImage(i)}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} loading="lazy" />
                </button>
              ))}
            </div>
            <div className="product-detail__main-image">
              {product.badge && (
                <span className={`product-card__badge product-card__badge--${product.badge.toLowerCase().replace(' ', '-')}`}>
                  {product.badge}
                </span>
              )}
              {discount && (
                <span className="product-detail__discount">-{discount}% OFF</span>
              )}
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="product-detail__img"
              />
            </div>
          </div>

          {/* Info */}
          <div className="product-detail__info">
            <span className="product-detail__category">{product.category}</span>
            <h1 className="product-detail__name">{product.name}</h1>

            {/* Rating */}
            <div className="product-detail__rating">
              <div className="stars">
                {stars.map((type, i) => (
                  <span key={i} className={`star ${type === 'full' ? 'filled' : ''}`}>★</span>
                ))}
              </div>
              <span className="product-detail__rating-value">{product.rating}</span>
              <span className="product-detail__reviews">({product.reviews.toLocaleString()} reviews)</span>
            </div>

            {/* Price */}
            <div className="product-detail__price-block">
              <span className="product-detail__price">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="product-detail__original">{formatPrice(product.originalPrice)}</span>
                  <span className="badge badge-danger">Save {formatPrice(product.originalPrice - product.price)}</span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="product-detail__description">{product.description}</p>

            {/* Features */}
            <div className="product-detail__features">
              <h4>Key Features</h4>
              <ul>
                {product.features.map((f) => (
                  <li key={f}>
                    <span className="product-detail__feature-check">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Stock */}
            <p className={`product-detail__stock ${product.stock < 10 ? 'low' : ''}`}>
              {product.stock < 10
                ? `⚡ Only ${product.stock} left in stock!`
                : `✓ In Stock (${product.stock} available)`}
            </p>

            {/* Quantity + Actions */}
            <div className="product-detail__actions">
              <div className="product-detail__qty">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >−</button>
                <span>{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock}
                >+</button>
              </div>
              <button
                className={`product-detail__add-btn ${addedMsg ? 'product-detail__add-btn--added' : ''}`}
                onClick={handleAddToCart}
              >
                {addedMsg ? '✓ Added to Cart!' : 'Add to Cart'}
              </button>
              <button
                className={`product-detail__wishlist-btn ${isWishlisted ? 'active' : ''}`}
                onClick={() => dispatch(toggleWishlist(product.id))}
                aria-label="Toggle wishlist"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="product-detail__related">
            <h2 className="section__title" style={{ marginBottom: 'var(--space-xl)' }}>
              Related Products
            </h2>
            <div className="products-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
