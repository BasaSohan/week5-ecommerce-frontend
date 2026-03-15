import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartCount, toggleCart } from '../../store/cartSlice';
import { selectIsLoggedIn, selectCurrentUser, logout } from '../../store/userSlice';
import { selectWishlist } from '../../store/productSlice';
import SearchBar from '../common/SearchBar';
import './Header.css';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartCount = useSelector(selectCartCount);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const currentUser = useSelector(selectCurrentUser);
  const wishlist = useSelector(selectWishlist);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        {/* Logo */}
        <Link to="/" className="header__logo">
          LUXE<span>SHOP</span>
        </Link>

        {/* Nav Links */}
        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/products" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link to="/products?category=Electronics" onClick={() => setMenuOpen(false)}>Electronics</Link>
          <Link to="/products?category=Accessories" onClick={() => setMenuOpen(false)}>Accessories</Link>
          <Link to="/wishlist" onClick={() => setMenuOpen(false)}>Wishlist</Link>
        </nav>

        {/* Right Actions */}
        <div className="header__actions">
          <SearchBar />

          {/* Wishlist */}
          <Link to="/wishlist" className="header__icon-btn" aria-label="Wishlist">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {wishlist.length > 0 && (
              <span className="header__badge">{wishlist.length}</span>
            )}
          </Link>

          {/* Cart */}
          <button
            className="header__icon-btn"
            onClick={() => dispatch(toggleCart())}
            aria-label="Shopping cart"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {cartCount > 0 && (
              <span className="header__badge header__badge--accent">{cartCount}</span>
            )}
          </button>

          {/* User */}
          {isLoggedIn ? (
            <div className="header__user" ref={userMenuRef}>
              <button
                className="header__avatar"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                aria-label="User menu"
              >
                {currentUser?.avatar || '?'}
              </button>
              {userMenuOpen && (
                <div className="header__user-menu">
                  <div className="header__user-menu-header">
                    <strong>{currentUser?.name}</strong>
                    <small>{currentUser?.email}</small>
                  </div>
                  <Link to="/wishlist" onClick={() => setUserMenuOpen(false)}>My Wishlist</Link>
                  <Link to="/cart" onClick={() => setUserMenuOpen(false)}>My Cart</Link>
                  <button onClick={handleLogout} className="header__logout-btn">Sign Out</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="header__login-btn">Sign In</Link>
          )}

          {/* Mobile menu toggle */}
          <button
            className="header__hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={menuOpen ? 'open' : ''} />
            <span className={menuOpen ? 'open' : ''} />
            <span className={menuOpen ? 'open' : ''} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
