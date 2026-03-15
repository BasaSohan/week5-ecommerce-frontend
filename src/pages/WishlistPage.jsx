import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectWishlist, selectAllProducts } from '../store/productSlice';
import ProductCard from '../components/ProductCard/ProductCard';
import './WishlistPage.css';

const WishlistPage = () => {
  const wishlist = useSelector(selectWishlist);
  const allProducts = useSelector(selectAllProducts);
  const wishlistProducts = allProducts.filter((p) => wishlist.includes(p.id));

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-page__header">
          <h1 className="wishlist-page__title">My Wishlist</h1>
          <span className="wishlist-page__count">{wishlistProducts.length} saved items</span>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="wishlist-page__empty">
            <div className="wishlist-page__empty-icon">♡</div>
            <h2>Your wishlist is empty</h2>
            <p>Save items you love by clicking the heart icon on any product.</p>
            <Link to="/products" className="wishlist-page__browse-btn">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="products-grid">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
